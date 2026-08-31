# Portfolio P1

## Bengali-Banglish Dataset

`download_dataset.py` downloads the [Bengali to Banglish dataset](https://www.kaggle.com/datasets/dadhichisarker/bengali-to-banglish-dataset) from Kaggle using [kagglehub](https://github.com/Kaggle/kagglehub).

### Setup

1. Install dependencies:
   ```
   pip install -r requirements.txt
   ```
2. Authenticate with Kaggle (see the [kagglehub authentication docs](https://github.com/Kaggle/kagglehub#authenticate)) — e.g. set the `KAGGLE_USERNAME` and `KAGGLE_KEY` environment variables, or place `kaggle.json` in `~/.kaggle/`.
3. Run the script:
   ```
   python download_dataset.py
   ```
   The dataset is cached locally and the local path is printed on completion.
