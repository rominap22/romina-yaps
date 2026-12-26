---
title: "Serving a Local Model with Ollama for Inference"
date: 2026-12-24
description: "How to serve an open-source LLM locally with Ollama and run inference from the command line, the REST API, and Python."
tags: ["ollama", "inference", "local-llm", "LLM", "open-source", "artificial-intelligence", "machine-learning"]
categories: ["Engineering"]
---
The purpose of this writeup is to show my personal experimentation with running open models locally with Ollama and explain my process simply and easily. This covers both serving and inference, with an application-building focus.

##### Environment details and setup
Based on [Ollama Quickstart docs](https://docs.ollama.com/quickstart) and running this on a MacBookPro (M5 Pro, 48 GB memory)
Download Ollama for macOS:
```bash
curl -fsSL https://ollama.com/install.sh | sh
```
I am choosing to do "Connect to your local Ollama server to run local models" for building an application.

[Source code for both apps on GitHub](https://github.com/rominap22/ollama-serving-inference)

##### 1. Send a request
- Start Ollama with `ollama serve` if it is NOT already running
- Download the model of choice (e.g. `ollama pull gemma4:e2b`)

##### 2. Run the model of choice locally by building an application

There are a few ways that Ollama's starter docs detail for running a model locally, including via a coding agent, building an application, or connecting a desktop app. This way is via building a simple application.

Ollama serves the model _and_ runs inference on your Mac. Serving means Ollama exposes a local endpoint your Python app can call. Inference happens when the model processes the prompt and generates a response.

   Create an `app.py` file in your project folder. In that folder, create a virtual environment and install the Ollama Python library:
   ```bash
   python3 -m venv .venv
   .venv/bin/python -m pip install ollama
   ollama pull gemma4:e2b
   ```

   Then run the app:

   ```bash
   .venv/bin/python app.py
   ```


##### 3. Build a custom app

##### 4. Add tool calling

##### 5. Build a race finder with a local Python tool

I built a Streamlit app that runs Gemma 4 E2B locally through Ollama. The app has two tabs:

- **My Races** lets me add, edit, and delete entries in `races.json`. Python validates the form, shows errors beside the affected fields, and asks for confirmation before deleting a race. These actions don’t use Gemma.
![Races List](save-race.png)

- **Race Chat** lets me ask questions about my saved races. Gemma interprets the question and returns structured filters, such as location, date range, and distance. Python calls `find_races` with those filters and formats the matches into readable text. For a question about my next race, it shows a single match. General questions, like “How long is a marathon?”, go straight to Gemma for an answer without a tool call / race lookup.
![Race Chat](race-chat.png)

The lookup only searches my saved list. It doesn’t verify live race listings; the app doesn’t need web search, an Ollama API key, or usage credits.

From the race app project folder, make sure Ollama is running and you’ve downloaded `gemma4:e2b`. Use the virtual environment from the previous section to install the dependencies and launch the app:

```bash
.venv/bin/python -m pip install -U streamlit ollama pycountry airportsdata geonamescache
.venv/bin/python -m streamlit run race_app.py --server.address 127.0.0.1
```

Open the local address printed in the terminal. Add an upcoming half marathon under **My Races**, then switch to **Race Chat** and ask, “When is my next half marathon?” If the **Tool calls** panel appears, expand it to see which filters Python used and what the saved-race lookup returned.

Python handles straightforward searches directly. For other saved-race questions, Gemma can interpret the request, and Python validates the filters and searches your saved races.