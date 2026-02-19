   const slider = document.getElementById('slider');
        const images = document.querySelectorAll('.slider-img');
        const overlay = document.getElementById('overlay');
        let currentIndex = 0;
        let isAnimating = false;
        let currentEffect = 'auto'; // Default mode

        // --- Effects Configuration ---
        const effects = {
            
            // 1. DISSOLVE
            dissolve: (nextImgSrc, onComplete) => {
                const rows = 5;
                const cols = 8;
                createGrid(rows, cols, nextImgSrc);
                const cells = document.querySelectorAll('.anim-cell');
                const shuffledCells = Array.from(cells).sort(() => Math.random() - 0.5);

                shuffledCells.forEach((cell, i) => {
                    cell.style.opacity = '0';
                    cell.style.transition = `opacity 0.6s ease ${i * 0.02}s`;
                    setTimeout(() => { cell.style.opacity = '1'; }, 50);
                });
                setTimeout(onComplete, (shuffledCells.length * 20) + 600);
            },

            // 2. CHECKERBOARD
            checkerboard: (nextImgSrc, onComplete) => {
                const rows = 6;
                const cols = 10;
                createGrid(rows, cols, nextImgSrc);
                const cells = document.querySelectorAll('.anim-cell');
                
                cells.forEach((cell) => {
                    cell.style.opacity = '0';
                    cell.style.transform = 'scale(0.5)';
                    const row = parseInt(cell.dataset.row);
                    const col = parseInt(cell.dataset.col);
                    const delay = (row + col) * 0.08;
                    cell.style.transition = `all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${delay}s`;
                    setTimeout(() => {
                        cell.style.opacity = '1';
                        cell.style.transform = 'scale(1)';
                    }, 50);
                });
                setTimeout(onComplete, 1800);
            },

            // 3. COMB
            comb: (nextImgSrc, onComplete) => {
                const rows = 1;
                const cols = 20; 
                createGrid(rows, cols, nextImgSrc);
                const cells = document.querySelectorAll('.anim-cell');

                cells.forEach((cell, i) => {
                    const startY = (i % 2 === 0) ? '-100%' : '100%';
                    cell.style.transform = `translateY(${startY})`;
                    const delay = i * 0.05;
                    cell.style.transition = `transform 0.6s ease-out ${delay}s`;
                    setTimeout(() => { cell.style.transform = 'translateY(0)'; }, 50);
                });
                setTimeout(onComplete, 1600);
            },

            // 4. MORPH (Spotlight)
            morph: (nextImgSrc, onComplete) => {
                overlay.innerHTML = '';
                const cell = document.createElement('div');
                cell.className = 'anim-cell';
                cell.style.width = '100%';
                cell.style.height = '100%';
                cell.style.backgroundImage = `url('${nextImgSrc}')`;
                cell.style.backgroundSize = 'cover';
                cell.style.backgroundPosition = 'center';
                
                cell.style.clipPath = 'circle(0% at 50% 50%)';
                cell.style.transition = 'clip-path 1.2s cubic-bezier(0.77, 0, 0.175, 1)';
                overlay.appendChild(cell);

                setTimeout(() => { cell.style.clipPath = 'circle(150% at 50% 50%)'; }, 50);
                setTimeout(onComplete, 1200);
            }
        };

        // --- Grid Creator ---
        function createGrid(rows, cols, bgImage) {
            overlay.innerHTML = '';
            const width = 100 / cols;
            const height = 100 / rows;

            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    const cell = document.createElement('div');
                    cell.className = 'anim-cell';
                    cell.dataset.row = r;
                    cell.dataset.col = c;
                    cell.style.width = `${width}%`;
                    cell.style.height = `${height}%`;
                    cell.style.backgroundImage = `url('${bgImage}')`;
                    cell.style.backgroundSize = `${cols * 100}% ${rows * 100}%`;
                    cell.style.backgroundPosition = `${c * (100 / (cols - 1))}% ${r * (100 / (rows - 1))}%`;
                    overlay.appendChild(cell);
                }
            }
        }

        // --- Main Slide Logic ---
        function changeSlide(direction) {
            if (isAnimating) return;
            isAnimating = true;

            const nextIndex = (currentIndex + direction + images.length) % images.length;
            const nextImgSrc = images[nextIndex].src;
            
            let selectedEffect = currentEffect;
            if (currentEffect === 'auto') {
                const keys = Object.keys(effects);
                selectedEffect = keys[Math.floor(Math.random() * keys.length)];
            }

            effects[selectedEffect](nextImgSrc, () => {
                images[currentIndex].classList.remove('active');
                images[nextIndex].classList.add('active');
                currentIndex = nextIndex;
                overlay.innerHTML = '';
                isAnimating = false;
            });
        }

   
        
        // Auto Play
        setInterval(() => changeSlide(1), 4000);


  //card crousel
  let position = 0;
  const track = document.getElementById("carouselTrack");
  const cardWidth = 270; // card + gap

  function slideRight() {
    position -= cardWidth;
    track.style.transform = `translateX(${position}px)`;
  }

  function slideLeft() {
    position += cardWidth;
    if (position > 0) position = 0;
    track.style.transform = `translateX(${position}px)`;
  }

