function toggleNote(button) {
    const note = button.nextElementSibling;
    note.classList.toggle('hidden');
    note.classList.toggle('visible');
  }

  let slideIndex = 1;
  showSlides(slideIndex);
  
  // Next/previous controls
  function plusSlides(n) {
    showSlides(slideIndex += n);
  }
  
  // Thumbnail image controls
  function currentSlide(n) {
    showSlides(slideIndex = n);
  }
  
  function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("dot");
    if (n > slides.length) {slideIndex = 1}
    if (n < 1) {slideIndex = slides.length}
    for (i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
    }
    for (i = 0; i < dots.length; i++) {
      dots[i].className = dots[i].className.replace(" active", "");
    }
    slides[slideIndex-1].style.display = "block";
    dots[slideIndex-1].className += " active";
  }

  function myFunction(imgs) {
    // Get the expanded image
    var expandImg = document.getElementById("expandedImg");
    // Get the image text
    var imgText = document.getElementById("imgtext");
    // Use the same src in the expanded image as the image being clicked on from the grid
    expandImg.src = imgs.src;
    // Use the value of the alt attribute of the clickable image as text inside the expanded image
    imgText.innerHTML = imgs.alt;
    // Show the container element (hidden with CSS)
    expandImg.parentElement.style.display = "block";
  }

  function toggleReveal(id) {
    const img = document.getElementById(id);
    const card = img.closest('.reveal-card');
    card.classList.toggle('revealed');
  }

  function initDecemberWheel() {
    const wheel = document.getElementById('decemberWheel');
    if (!wheel) return;

    let dragging = false;
    let lastX = 0;
    let velocity = 0;
    let lastTime = 0;
    let animationId = null;
    let currentRotation = 0;

    const setRotation = (deg) => {
      currentRotation = deg;
      wheel.style.setProperty('--rotation', `${currentRotation}deg`);
    };

    const animateMomentum = () => {
      velocity *= 0.95;
      if (Math.abs(velocity) < 0.01) {
        cancelAnimationFrame(animationId);
        animationId = null;
        return;
      }
      setRotation(currentRotation + velocity * 16);
      animationId = requestAnimationFrame(animateMomentum);
    };

    const onPointerDown = (event) => {
      dragging = true;
      wheel.setPointerCapture(event.pointerId);
      lastX = event.clientX;
      lastTime = performance.now();
      velocity = 0;
      if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
      wheel.classList.add('grabbing');
    };

    const onPointerMove = (event) => {
      if (!dragging) return;
      const now = performance.now();
      const deltaX = event.clientX - lastX;
      const dt = Math.max(now - lastTime, 16);
      const change = deltaX * 0.5;
      setRotation(currentRotation + change);
      velocity = (change / dt) * 16;
      lastX = event.clientX;
      lastTime = now;
    };

    const onPointerUp = () => {
      if (!dragging) return;
      dragging = false;
      wheel.classList.remove('grabbing');
      if (Math.abs(velocity) > 0.2 && !animationId) {
        animationId = requestAnimationFrame(animateMomentum);
      }
    };

    wheel.addEventListener('pointerdown', onPointerDown);
    wheel.addEventListener('pointermove', onPointerMove);
    wheel.addEventListener('pointerup', onPointerUp);
    wheel.addEventListener('pointercancel', onPointerUp);
    wheel.addEventListener('mouseleave', onPointerUp);
  }

  initDecemberWheel();

  let crosswordCompleted = false;

  function checkCrosswordCompletion() {
    const inputs = document.querySelectorAll('#crosswordGrid input');
    if (!inputs.length) return;

    const allFilled = Array.from(inputs).every(input => input.value.trim().length > 0);
    if (allFilled && !crosswordCompleted) {
      crosswordCompleted = true;
      launchConfetti();
    } else if (!allFilled) {
      crosswordCompleted = false;
    }
  }

  function launchConfetti() {
    const container = document.createElement('div');
    container.className = 'confetti-container';

    const colors = ['#FF4B4B', '#FFD93D', '#4BCBFF', '#6A5CFF', '#FF7BA9', '#6EEB83'];
    const count = 80;

    for (let i = 0; i < count; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      const size = Math.floor(Math.random() * 10) + 8;
      const left = Math.random() * 100;
      const delay = Math.random() * 1.5;
      const rotate = Math.random() * 360;
      const color = colors[Math.floor(Math.random() * colors.length)];

      piece.style.width = `${size}px`;
      piece.style.height = `${size * 1.4}px`;
      piece.style.backgroundColor = color;
      piece.style.left = `${left}vw`;
      piece.style.top = '-20px';
      piece.style.transform = `rotate(${rotate}deg)`;
      piece.style.animationDelay = `${delay}s`;
      piece.style.animationDuration = `${3 + Math.random() * 2}s`;
      piece.style.opacity = `${0.7 + Math.random() * 0.3}`;

      container.appendChild(piece);
    }

    document.body.appendChild(container);
    setTimeout(() => {
      container.remove();
    }, 5500);
  }

  const crosswordData = {
    grid: [
      'cactusclub###b###',
      'l###n#h##o###a###',
      'a###i#i##t###n###',
      'r###v#p#lalaland#',
      'k###e#m##n###n###',
      'k###r#u#vietnam##',
      'e###s#n##c#######',
      'nezha#k#haidilao#',
      't###l#s##l####r##',
      '##l#####b###s#c##',
      'guatemala#m#e#t##',
      '##u#####n#o#v#e##',
      '##f#####h#n#i#r##',
      '#yellow#m#k#l#y##',
      '##y####cineplex##',
      '##########y#e####',
      '#################'
    ],
    numbers: [
      [1, null, null, null, 2, null, 3, null, null, 5, null, null, null, 10, null, null, null],
      [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, 7, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, 9, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      [4, null, null, null, null, null, null, null, 12, null, null, null, null, null, 15, null, null],
      [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      [null, null, 8, null, null, null, null, null, 13, null, null, null, 17, null, null, null, null],
      [6, null, null, null, null, null, null, null, null, null, 14, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      [null, 11, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, 16, null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null]
    ],
    clues: {
      across: [
        { number: 1, clue: 'Drake Peach bellini' },
        { number: 4, clue: 'Chinese movie' },
        { number: 6, clue: 'South American Country' },
        { number: 7, clue: 'Movie we saw live' },
        { number: 9, clue: 'Where Evan wants to go next' },
        { number: 11, clue: 'Wig colour for Elyse\'s birthday' },
        { number: 12, clue: 'Hotpot place we go to' },
        { number: 16, clue: 'The start of it all' }
      ],
      down: [
        { number: 1, clue: 'Who Evan was for halloween' },
        { number: 2, clue: 'Amusement park' },
        { number: 3, clue: 'Our first Halloween costume' },
        { number: 5, clue: 'Royal _____ Garden' },
        { number: 8, clue: 'Our first concert / Our best concert' },
        { number: 10, clue: 'What kinda crawl did we do' },
        { number: 13, clue: 'Evan\'s Favourite Food' },
        { number: 14, clue: 'Funky _____' },
        { number: 15, clue: 'Best windbreaker brand' },
        { number: 17, clue: 'The best city in Spain' }
      ]
    }
  };

  buildCrossword();

  function buildCrossword() {
    const gridElement = document.getElementById('crosswordGrid');
    const cluesElement = document.getElementById('crosswordClues');
    if (!gridElement || !cluesElement) return;

    gridElement.innerHTML = '';
    crosswordData.grid.forEach((row, rowIndex) => {
      row.split('').forEach((cellChar, colIndex) => {
        const cell = document.createElement('div');
        cell.classList.add('cell');

        if (cellChar === '#') {
          cell.classList.add('black');
        } else {
          const input = document.createElement('input');
          input.maxLength = 1;
          input.autocomplete = 'off';
          input.spellcheck = false;
          input.dataset.answer = cellChar.toUpperCase();
          input.addEventListener('input', (event) => {
            event.target.value = event.target.value.toUpperCase().replace(/[^A-Z]/g, '');
            checkCrosswordCompletion();
          });
          cell.appendChild(input);
        }

        const number = crosswordData.numbers[rowIndex][colIndex];
        if (number) {
          cell.classList.add('numbered');
          cell.dataset.number = number;
        }

        gridElement.appendChild(cell);
      });
    });

    cluesElement.innerHTML = '<h3>Across</h3>' +
      crosswordData.clues.across.map(item => `<p><strong>${item.number}.</strong> ${item.clue}</p>`).join('') +
      '<h3>Down</h3>' +
      crosswordData.clues.down.map(item => `<p><strong>${item.number}.</strong> ${item.clue}</p>`).join('');
  }
