# NeuroScanAI

**NeuroScanAI** is an AI-driven web application enabling automated detection and analysis of brain tumors from MRI scans. Powered by a state-of-the-art Convolutional Neural Network (CNN) implemented in TensorFlow/Keras, it classifies scans into four categories:

- **Glioma**
- **Meningioma**
- **Pituitary**
- **No Tumor**

## ⚡ Key Features

- **Intuitive Web Upload**: Seamless MRI scan upload via UI
- **Automated Tumor Classification**: CNN-based multi-class prediction
- **Grad-CAM Visualization**: Interactive heatmap highlighting tumor regions
- **Confidence Scoring**: Detailed probability for each class prediction
- **Clinical Guidance**: Severity-based medical recommendations
- **Robust Backend**: Flask-powered API for efficient inference

## 🏗️ Tech Stack

| Component      | Technology                       |
|----------------|----------------------------------|
| Frontend       | HTML, CSS (Bootstrap / Tailwind) |
| Backend        | Flask (Python)                   |
| Deep Learning  | TensorFlow, Keras                |
| Visualization  | OpenCV, Matplotlib, Grad-CAM     |
| Language       | Python 3.8+                      |

## 📊 Dataset

- **Source**: Real-world brain MRI images
- **Size**: 7,000+ labeled scans
- **Classes**: Glioma, Meningioma, Pituitary, No Tumor
- **Preprocessing**:
  - Resize → 150×150 pixels
  - Normalization
  - Augmentation

## 🧠 Model Architecture

- **Layers**:
    - 3× Convolutional blocks (32, 64, 128 filters)
    - ReLU activations, max-pooling after each block
    - Flatten layer
    - Dense layer with dropout (0.5)
    - Output: Softmax (4-class)
- **Optimizer**: Adam
- **Loss Function**: Categorical Crossentropy
- **Test Accuracy**: ~76.43%

## 📁 Project Structure

```
mri_tumor_webapp/
│
├── app.py                        # Flask backend
├── requirements.txt              # Dependencies
├── model/
│   └── mri_scan_tumor_detector.h5
├── templates/
│   ├── index.html
│   └── result.html
├── static/
│   ├── uploads/                  # Uploaded MRI scans
│   ├── results/                  # Grad-CAM output images
│   └── style.css
└── utils/
    └── gradcam.py                # Heatmap generation script
```

---

> **Ready to revolutionize brain tumor diagnosis?  
> Clone NeuroScanAI and deploy cutting-edge AI for clinical precision.**
