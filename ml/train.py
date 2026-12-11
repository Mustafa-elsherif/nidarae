"""Fit a small query projection on frozen E5 vectors. No CPU training path."""
import json
import sys
from pathlib import Path
import torch
from torch.nn.functional import normalize, cross_entropy

assert torch.cuda.is_available(), "CUDA is required"
device = torch.device("cuda")
torch.manual_seed(412)
torch.backends.cuda.matmul.allow_tf32 = False
data = json.loads(Path("model/features.json").read_text())
assert "test" not in data, "Extract development features first"
ids = data["ids"]
out = Path(sys.argv[1])
out.mkdir(exist_ok=True, parents=True)


def batch(rows):
    x = torch.tensor([r["v"] for r in rows], device=device)
    y = torch.tensor([ids.index(r["id"]) for r in rows], device=device)
    return x, y


x, y = batch(data["train"])
valid = [r for r in data["valid"] if r["id"] in ids]
v, target = batch(valid)
mean = x.mean(0)
x, v = normalize(x - mean), normalize(v - mean)
# Balance languages and treat other topics in the batch as negatives.
prototypes = normalize(torch.stack([x[y == k].mean(0) for k in range(len(ids))]))
best = -1
history = []
for lr in (0.001, 0.003):
    adapter = torch.nn.Linear(384, 384, bias=False, device=device)
    torch.nn.init.eye_(adapter.weight)
    opt = torch.optim.AdamW(adapter.parameters(), lr=lr, weight_decay=0.01)
    for epoch in range(41):
        z = normalize(adapter(x))
        loss = cross_entropy(z @ prototypes.T / 0.08, y)
        with torch.no_grad():
            weights = prototypes @ adapter.weight
            logits = v @ weights.T
            order = logits.argsort(descending=True)
            rank = (order == target[:, None]).float().argmax(1) + 1
            score = (1 / rank).mean().item()
            history.append(dict(lr=lr, epoch=epoch, loss=loss.item(), mrr=score,
                                top1=int((rank == 1).sum())))
            if score > best:
                best = score
                torch.save(dict(state=adapter.state_dict(), mean=mean,
                                prototypes=prototypes, config=history[-1]), out/"best.pt")
                # Fold the learned projection into the prototype matrix.
                export = dict(ids=ids, center=mean.tolist(), weights=weights.tolist(),
                              base=prototypes.tolist(), selected=history[-1])
        if epoch < 40:
            opt.zero_grad()
            loss.backward()
            torch.nn.utils.clip_grad_norm_(adapter.parameters(), 1.0)
            opt.step()
    print(history[-1])
export["device"] = torch.cuda.get_device_name()
print("initial", history[0], "best", export["selected"], export["device"],
      "peak", torch.cuda.max_memory_allocated())
Path("model/run.json").write_text(json.dumps(export))
(out/"history.json").write_text(json.dumps(history))
