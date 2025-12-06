# Task 3 – API Gateway / Ingress & Service Communication

## 1. Goal

- Use an Ingress Controller as an API Gateway to unify external access.
- Route:
  - `/` → Frontend service
  - `/apior/api/` → Backend service
- Use friendly hostname: `http://node-react.local`

---

## 2. Kubernetes Setup

### 2.1 Ingress Manifest

File: `ingress-dev.yaml`

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: task3-ingress
  annotations:
    nginx.ingress.kubernetes.io/rewrite-target: /
spec:
  rules:
  - host: node-react.local
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: frontend
            port:
              number: 80
      - path: /apior/api/
        pathType: Prefix
        backend:
          service:
            name: backend
            port:
              number: 5000
