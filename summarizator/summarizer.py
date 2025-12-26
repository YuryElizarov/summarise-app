import os

os.environ["KMP_DUPLICATE_LIB_OK"] = "TRUE"
os.environ["OMP_NUM_THREADS"] = "1"
os.environ["MKL_NUM_THREADS"] = "1"

from pathlib import Path
import yt_dlp as ytdl
from moviepy import VideoFileClip
import ffmpeg
import torch
from faster_whisper import WhisperModel
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM

DONWLOAD_DIR = os.environ.get("DOWNLOAD_DIR", "downloads")

WHISPER_MODEL = None

def get_whisper_model():
    global WHISPER_MODEL
    if WHISPER_MODEL is None:
        print("Initializing Whisper model...")
        WHISPER_MODEL = WhisperModel(
            "small",
            device="cpu",
            compute_type="int8",
            cpu_threads=1,
        )
    return WHISPER_MODEL

# summarizer
SUM_MODEL = None
SUM_TOKENIZER = None

def get_summarizer():
    global SUM_MODEL, SUM_TOKENIZER

    if SUM_MODEL is None:
        from transformers import AutoTokenizer, AutoModelForSeq2SeqLM
        import torch

        torch.set_num_threads(1)
        torch.set_num_interop_threads(1)

        SUM_TOKENIZER = AutoTokenizer.from_pretrained(
            "LaciaStudio/Lacia_sum_small_v1"
        )
        SUM_MODEL = AutoModelForSeq2SeqLM.from_pretrained(
            "LaciaStudio/Lacia_sum_small_v1"
        )

    return SUM_MODEL, SUM_TOKENIZER

def download_video(url: str, out_dir: str = "downloads") -> Path:
    out_dir_p = Path(out_dir)
    out_dir_p.mkdir(parents=True, exist_ok=True)
    ydl_opts = {
        'outtmpl': str(out_dir_p / '%(title)s.%(ext)s'),
        'format': 'bestvideo+bestaudio/best',
        'noplaylist': True,
        'quiet': True,
        'no_warnings': True,

        'cookiesfrombrowser': ('chrome',),
    }
    with ytdl.YoutubeDL(ydl_opts) as ydl:
        info = ydl.extract_info(url, download=True)
        filename = ydl.prepare_filename(info)
    return Path(filename)


def extract_audio_to_wav(video_path: Path, sr: int = 16000) -> Path:
    out_wav = video_path.with_suffix(".wav")

    clip = VideoFileClip(str(video_path))
    clip.audio.write_audiofile(
        str(out_wav),
        fps=sr,
        codec="pcm_s16le",
        ffmpeg_params=["-ac", "1"],
        logger="bar",
    )
    clip.close()

    return out_wav



def transcribe_audio_wisper(audio_path: Path, model_size: str = 'small', language: str = 'ru',
                            task: str = 'transcribe') -> str:
    print("Before transcribe")
    model = get_whisper_model()
    print("Model ready")
    segments, info = model.transcribe(str(audio_path), beam_size=5, language=language, task=task)
    print("After transcribe")
    texts = []
    for i, segment in enumerate(segments, start=1):
        print(f"[{i}] {segment.start:.1f}s - {segment.end:.1f}s")
        texts.append(segment.text)

    print("Transcription finished")
    full_text = ' '.join(texts)
    return full_text


def summarize_text(text: str) -> str:
    model, tokenizer = get_summarizer()

    input_text = "summarize: " + text

    inputs = tokenizer(
        input_text,
        max_length=512,
        truncation=True,
        padding="longest",
        return_tensors="pt"
    )

    with torch.no_grad():
        summary_ids = model.generate(
            input_ids=inputs["input_ids"],
            attention_mask=inputs.get("attention_mask"),
            max_length=150,
            num_beams=2,
            do_sample=False,
        )

    summary = tokenizer.decode(summary_ids[0], skip_special_tokens=True)
    return summary



def summarize_pipeline(task_id: int, url: str):
    print(f'Start Summary {task_id} for {url}')
    video_path = download_video(url)
    print(f'Get video {video_path}')
    audio_path = extract_audio_to_wav(video_path)
    print(f'Get audio {audio_path}')
    transcript = transcribe_audio_wisper(audio_path)
    print(f'Get transcript {transcript}')
    summary = summarize_text(transcript)
    print(f'Summary {task_id} for {url}: {summary}')
    return summary