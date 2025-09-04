
const container = document.querySelector(".container");
const cards = Array.from(document.querySelectorAll(".card"));

function updateStack() {
  cards.forEach((card, i) => {
    gsap.to(card, {
      scale: 1 - i * 0.05,
      y: i * 10,
      rotation: (i % 2 === 0 ? -1 : 1) * i * 2,
      zIndex: cards.length - i,
      duration: 0.4,
      ease: "power2.out"
    });
  });
}
updateStack();

cards.forEach((card) => {
  Draggable.create(card, {
    type: "x,y",
    inertia: true,
    edgeResistance: 0.65,
    onDragEnd: function () {
      if (Math.abs(this.x) > 100) {
        let dragged = this.target;
        gsap.to(dragged, {
          x: this.x > 0 ? 80 : -80,
          y: 180,
          rotation: this.x > 0 ? 10 : -10,
          duration: 0.5,
          ease: "power2.inOut",
          onComplete: () => {
            container.appendChild(dragged);
            gsap.set(dragged, { x: 0, y: 0, rotation: 0 });
            cards.push(cards.shift());
            updateStack();
          }
        });
      } else {
        gsap.to(this.target, { x: 0, y: 0, rotation: 0, duration: 0.3 });
      }
    }
  });
});