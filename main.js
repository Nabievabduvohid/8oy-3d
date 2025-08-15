let voices = [];

function loadVoices() {
    voices = speechSynthesis.getVoices();
    const voiceSelect = document.getElementById("voiceSelect");
    voiceSelect.innerHTML = voices.map(voice => 
        `<option value="${voice.name}">${voice.name} (${voice.lang})</option>`
    ).join('');
}

// Ba’zi brauzerlarda ovozlar kech yuklanadi
speechSynthesis.onvoiceschanged = loadVoices;

function speakText() {
    const text = document.getElementById("text").value;
    const voiceName = document.getElementById("voiceSelect").value;
    const utterance = new SpeechSynthesisUtterance(text);
    const selectedVoice = voices.find(voice => voice.name === voiceName);
    if (selectedVoice) {
        utterance.voice = selectedVoice;
    }
    speechSynthesis.speak(utterance);
}