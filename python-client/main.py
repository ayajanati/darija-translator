
import requests
import os
import tkinter as tk
from tkinter import messagebox
from requests.auth import HTTPBasicAuth


API_URL = (
    "http://localhost:8080/"
    "darija-translator/rest/api/translate"
)

USERNAME = os.getenv("TRANSLATOR_USERNAME")
PASSWORD = os.getenv("TRANSLATOR_PASSWORD")


def translate():
    text = input_text.get("1.0", tk.END).strip()

    if not text:
        messagebox.showwarning("Warning", "Please enter some text.")
        return

    if not USERNAME or not PASSWORD:
        messagebox.showerror(
            "Configuration error",
            "API credentials are not configured."
        )
        return

    translate_button.config(state=tk.DISABLED)
    result_text.delete("1.0", tk.END)
    result_text.insert(tk.END, "Translating...")
    root.update_idletasks()

    try:
        response = requests.post(
            API_URL,
            json={"text": text},
            auth=HTTPBasicAuth(USERNAME, PASSWORD),
            timeout=90
        )

        response.raise_for_status()

        data = response.json()
        translation = data["translatedText"]

        result_text.delete("1.0", tk.END)
        result_text.insert(tk.END, translation)

    except requests.exceptions.RequestException as error:
        messagebox.showerror("API Error", str(error))
        result_text.delete("1.0", tk.END)

    except (KeyError, ValueError) as error:
        messagebox.showerror("Response Error", str(error))

    finally:
        translate_button.config(state=tk.NORMAL)


root = tk.Tk()
root.title("Darija Translator")
root.geometry("600x450")

title = tk.Label(
    root,
    text="Darija Translator",
    font=("Arial", 20, "bold")
)
title.pack(pady=15)

tk.Label(root, text="Enter English text:").pack()

input_text = tk.Text(
    root,
    height=5,
    font=("Arial", 13)
)
input_text.pack(fill=tk.X, padx=20, pady=10)

translate_button = tk.Button(
    root,
    text="Translate",
    command=translate,
    font=("Arial", 12),
    padx=20
)
translate_button.pack(pady=10)

tk.Label(root, text="Darija translation:").pack()

result_text = tk.Text(
    root,
    height=7,
    font=("Arial", 18),
    wrap=tk.WORD
)
result_text.pack(fill=tk.BOTH, expand=True, padx=20, pady=10)

root.mainloop()
