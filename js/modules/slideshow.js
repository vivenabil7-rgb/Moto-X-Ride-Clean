const FILES = ['motorcycle-wash.jpg', 'slide1.webp', 'slide2.webp', 'slide3.webp', 'slide4.webp'];
const src = (name) => new URL(`../../assets/images/${name}`, import.meta.url).href;

export function setupSlideshow() {
  const layers = [0, 1].map(() => {
    const div = document.createElement('div');
    div.className = 'bg';
    div.setAttribute('aria-hidden', 'true');
    document.body.append(div);
    return div;
  });
  let i = 0;
  let front = 0;

  const show = () => {
    const url = src(FILES[i]);
    const img = new Image();
    img.onload = () => {
      front = 1 - front;
      layers[front].style.backgroundImage =
        `linear-gradient(rgba(7,9,12,.6), rgba(7,9,12,.85)), url("${url}")`;
      layers[front].classList.add('on');
      layers[1 - front].classList.remove('on');
    };
    img.src = url;
  };

  show();
  setInterval(() => {
    i = (i + 1) % FILES.length;
    show();
  }, 5000);
}
