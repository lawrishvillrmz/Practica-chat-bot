
  const responses = {
    'hola': '¡Hola! ¿Cómo estás?',
    'adiós': '¡Adiós! Que tengas un buen día.',
    'adios': '¡Adiós! Que tengas un buen día.',
    'cómo estás': 'Estoy bien, gracias por preguntar.',
    'como estas': 'Estoy bien, gracias por preguntar.',
    'qué puedes hacer': 'Puedo responder a tus preguntas básicas.',
    'que puedes hacer': 'Puedo responder a tus preguntas básicas.',
    'ayuda ': 'Prueba escribir: hola, adiós, cómo estás, qué puedes hacer.',
    'gracias': 'De nada. ¡Estoy aquí para lo que necesites!',
    
  };

  const chatMessages = document.getElementById('chatMessages');
  const userInput    = document.getElementById('userInput');
  const sendBtn      = document.getElementById('sendBtn');
  const hintsEl      = document.getElementById('hints');

  const hints = ['hola', 'cómo estás', 'qué puedes hacer', 'adiós', 'ayuda'];

  hints.forEach(hint => {
    const chip = document.createElement('span');
    chip.className   = 'hint-chip';
    chip.textContent = hint;
    chip.addEventListener('click', () => {
      userInput.value = hint;
      sendMessage();
    });
    hintsEl.appendChild(chip);
  });

  function getTime() {
    return new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
  }

  function addMessage(text, role /* 'user' | 'bot' */) {
    const wrapper = document.createElement('div');
    wrapper.className = `message ${role}`;

    const avatar = document.createElement('div');
    avatar.className = 'msg-avatar';
    avatar.textContent = role === 'bot' ? '👽' : '🙂';

    const content = document.createElement('div');

    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    bubble.textContent = text;

    const time = document.createElement('div');
    time.className = 'msg-time';
    time.textContent = getTime();

    content.appendChild(bubble);
    content.appendChild(time);

    wrapper.appendChild(avatar);
    wrapper.appendChild(content);

    chatMessages.appendChild(wrapper);
   
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function getBotResponse(userText) {
    const key = userText.toLowerCase().trim();

    if (responses[key]) return responses[key];

    for (const k in responses) {
      if (key.includes(k)) return responses[k];
    }

    return 'Lo siento, no entiendo esa pregunta. Escribe "ayuda" para ver qué puedo hacer.';
  }

  function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    
    addMessage(text, 'user');

   
    userInput.value = '';
    sendBtn.disabled = true;

    setTimeout(() => {
      const botReply = getBotResponse(text);
      addMessage(botReply, 'bot');
      sendBtn.disabled = false;
      userInput.focus();
    }, 600);
  }

  sendBtn.addEventListener('click', sendMessage);

  userInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') sendMessage();
  });

  setTimeout(() => {
    addMessage('Hola! Soy tu chatbot.', 'bot');
  }, 400);
