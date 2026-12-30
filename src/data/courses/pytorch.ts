import type { CourseProfile } from "./types";

export const pytorchProfile: CourseProfile = {
  "label": "PyTorch",
  "icon": "🔥",
  "color": "#ee4c2c",
  "overview": "Master modern PyTorch from foundations and core concepts to advanced production techniques.",
  "goals": [
    "Master foundational and advanced syntax of PyTorch",
    "Understand runtime execution models, memory management, and idioms",
    "Build production-grade applications with modern tooling and best practices"
  ],
  "examples": [
    {
      "title": "PyTorch Demonstration",
      "language": "pytorch",
      "code": "// PyTorch Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Tensor fundamentals",
      "topics": [
        "Tensor fundamentals",
        "Shapes",
        "Dtypes",
        "Devices",
        "CPU",
        "GPU"
      ]
    },
    {
      "title": "2. Tensor creation & nn.Module",
      "topics": [
        "Tensor creation",
        "Indexing",
        "Broadcasting",
        "Autograd",
        "Computational graphs",
        "nn.Module"
      ]
    },
    {
      "title": "3. Parameters & Training loops",
      "topics": [
        "Parameters",
        "Buffers",
        "Datasets",
        "DataLoaders",
        "Transforms",
        "Training loops"
      ]
    },
    {
      "title": "4. Loss functions & CNNs",
      "topics": [
        "Loss functions",
        "Optimizers",
        "Schedulers",
        "Backpropagation",
        "Initialization",
        "CNNs"
      ]
    },
    {
      "title": "5. RNNs & Embeddings",
      "topics": [
        "RNNs",
        "LSTM",
        "GRU",
        "Attention",
        "Transformers",
        "Embeddings"
      ]
    },
    {
      "title": "6. Transfer learning & Compilation",
      "topics": [
        "Transfer learning",
        "Fine-tuning",
        "Checkpoints",
        "Mixed precision",
        "AMP",
        "Compilation"
      ]
    },
    {
      "title": "7. Distributed training & Pruning",
      "topics": [
        "Distributed training",
        "DDP",
        "FSDP",
        "Tensor parallelism",
        "Quantization",
        "Pruning"
      ]
    },
    {
      "title": "8. Profiling & deployment",
      "topics": [
        "Profiling",
        "Memory optimization",
        "Custom operators",
        "C++ extensions",
        "Export",
        "deployment"
      ]
    },
    {
      "title": "9. TorchScript/modern export & Reproducibility",
      "topics": [
        "TorchScript/modern export",
        "ONNX interoperability",
        "Model serving",
        "Reproducibility"
      ]
    }
  ]
};
