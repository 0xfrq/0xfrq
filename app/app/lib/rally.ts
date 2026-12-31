import calendar from "@/data/github-contributions.json";

export function intensity(count: number) {
  return count >= 20 ? 4 : count >= 10 ? 3 : count >= 4 ? 2 : count > 0 ? 1 : 0;
}

type Brick = { column: number; row: number; count: number };
type Phase = "ready" | "running" | "paused" | "lost" | "won";
const rounds: { bricks: Brick[]; dates: string }[] = [];
const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});
const columns = 14;
for (let start = 0; start < calendar.weeks.length; start += columns) {
  const weeks = calendar.weeks.slice(start, start + columns);
  const bricks = weeks.flatMap((week, column) =>
    week.days.filter(day => day.count > 0).map(day => ({
      column, row: new Date(day.date).getUTCDay(), count: day.count,
    }))
  );
  if (bricks.length) {
    const days = weeks.flatMap(week => week.days);
    const dates = dateFormat.formatRange(new Date(days[0].date), new Date(days[days.length - 1].date));
    rounds.push({ bricks, dates });
  }
}

export const roundCount = rounds.length;
export const width = 700;
const cell = width / columns;
const clamp = (x: number, min: number, max: number) => Math.max(min, Math.min(max, x));
const colors = ["", "#414ca6", "#467dfa", "#38c5ff", "#72ffe2"];

export class Rally {
  height = 500;
  score = 0;
  lives = 3;
  round = 0;
  hits = 0;
  phase: Phase = "ready";
  private bricks = rounds[0].bricks;
  private paddle = width / 2;
  private x = this.paddle;
  private y = 0;
  private dx = 0;
  private dy = 0;
  private trail: { x: number; y: number }[] = [];
  private bursts: { x: number; y: number; count: number; age: number }[] = [];

  get radius() { return clamp(this.height / 72, 6, 11); }
  get dates() { return rounds[this.round].dates; }
  get halfPaddle() { return 78 - 6 * this.round; }
  get floor() { return this.height - Math.min(94, this.height * .11); }
  get rowHeight() { return Math.min(this.height * .063, 56); }
  get speed() { return (200 + this.height * .39) * (1 + this.round * .07); }

  resize(height: number) {
    this.y *= height / this.height;
    this.height = height;
    this.trail = [];
    this.bursts = [];
  }

  steer(x: number) {
    this.paddle = clamp(x, this.halfPaddle, width - this.halfPaddle);
  }

  action() {
    if (this.phase === "lost" || this.phase === "won") {
      this.score = this.round = this.hits = 0;
      this.lives = 3;
      this.bricks = rounds[0].bricks;
      this.paddle = width / 2;
      this.phase = "ready";
    } else if (this.phase === "ready") {
      this.x = this.paddle;
      this.y = this.floor - this.radius;
      this.trail = [];
      this.bursts = [];
      this.bounce(this.paddle > width / 2 ? -.38 : .38);
      this.phase = "running";
    } else {
      this.phase = this.phase === "running" ? "paused" : "running";
    }
  }

  private bounce(offset: number) {
    const angle = clamp(offset, -1, 1) * 1.08;
    this.dx = Math.sin(angle);
    this.dy = -Math.cos(angle);
  }

  private hit(brick: Brick) {
    this.hits++;
    const range = this.hits % 4 === 0 ? 1 : 0;
    this.bricks = this.bricks.filter(other => {
      if (Math.abs(other.column - brick.column) > range || Math.abs(other.row - brick.row) > range) return true;
      this.score += other.count;
      this.bursts.push({
        x: (other.column + .5) * cell, y: (other.row + 1) * this.rowHeight, count: other.count, age: 0,
      });
      return false;
    });
    if (!this.bricks.length) {
      if (this.round === roundCount - 1) this.phase = "won";
      else {
        this.bricks = rounds[++this.round].bricks;
        this.lives = Math.min(3, this.lives + 1);
        this.phase = "ready";
      }
    }
  }

  update(seconds: number, direction: number) {
    if (this.phase !== "running" && this.phase !== "ready") return;
    this.steer(this.paddle + direction * seconds * 650);
    if (this.phase !== "running") return;
    this.trail.unshift({ x: this.x, y: this.y });
    if (this.trail.length > 10) this.trail.pop();
    for (const burst of this.bursts) burst.age += seconds;
    while (this.bursts.length && this.bursts[0].age >= .55) this.bursts.shift();
    // Limit travel per collision check so fast shots cannot skip a brick.
    const distance = seconds * this.speed;
    const steps = Math.ceil(distance / (this.radius * .65));
    for (let i = 0; i < steps && this.phase === "running"; i++) this.move(distance / steps);
  }

  private move(distance: number) {
    const r = this.radius;
    const prevX = this.x, prevY = this.y;
    this.x += this.dx * distance;
    this.y += this.dy * distance;
    if (this.x < r || this.x > width - r) {
      this.x = clamp(this.x, r, width - r);
      this.dx *= -1;
    }
    if (this.y < r) {
      this.y = r;
      this.dy = Math.abs(this.dy);
    }
    if (prevY + r <= this.floor && this.y + r >= this.floor &&
        Math.abs(this.x - this.paddle) < this.halfPaddle + r) {
      this.y = this.floor - r;
      this.bounce((this.x - this.paddle) / this.halfPaddle);
    }
    if (this.y - r > this.height) {
      this.phase = --this.lives ? "ready" : "lost";
      return;
    }
    for (const brick of this.bricks) {
      const left = brick.column * cell + 2, right = left + cell - 4;
      const top = (brick.row + .5) * this.rowHeight + 2, bottom = top + this.rowHeight - 4;
      if (this.x + r < left || this.x - r > right || this.y + r < top || this.y - r > bottom) continue;
      if (prevX + r <= left || prevX - r >= right) this.dx *= -1;
      else this.dy *= -1;
      this.x = prevX;
      this.y = prevY;
      this.hit(brick);
      break;
    }
  }

  draw(ctx: CanvasRenderingContext2D, reduced: boolean) {
    ctx.clearRect(0, 0, width, this.height);
    ctx.fillStyle = "#323954";
    for (let column = 0; column < columns; column++) {
      for (let row = 0; row < 7; row++) {
        ctx.fillRect((column + .5) * cell - 1, (row + 1) * this.rowHeight - 1, 2, 2);
      }
    }
    for (const { column, row, count } of this.bricks) {
      const x = column * cell + 2, y = (row + .5) * this.rowHeight + 2;
      ctx.fillStyle = colors[intensity(count)];
      ctx.fillRect(x, y, cell - 4, this.rowHeight - 4);
      ctx.fillStyle = "#ffffff42";
      ctx.fillRect(x, y, cell - 4, 2);
    }
    if (this.phase === "won" || this.phase === "lost") return;
    const ready = this.phase === "ready";
    const x = ready ? this.paddle : this.x, y = ready ? this.floor - this.radius : this.y;
    const disc = (x: number, y: number, radius: number) => {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    };
    if (ready) {
      ctx.fillStyle = "#ffffff80";
      const spacing = Math.min(21, this.height * .055);
      for (let i = 1; i <= 5; i++) {
        disc(x + (x > width / 2 ? -1 : 1) * i * spacing * .435, y - i * spacing, 2);
      }
    } else if (!reduced) {
      ctx.fillStyle = "#7deaff";
      this.trail.forEach((p, i) => {
        ctx.globalAlpha = (10 - i) / 18;
        disc(p.x, p.y, this.radius * (1 - i / 11));
      });
      ctx.font = "bold 18px monospace";
      ctx.textAlign = "center";
      for (const burst of this.bursts) {
        ctx.globalAlpha = 1 - burst.age / .55;
        ctx.fillStyle = "#fff";
        ctx.fillText("+" + burst.count, burst.x, burst.y + 6 - burst.age * 35);
        for (let i = 0; i < 6; i++) {
          ctx.fillStyle = colors[intensity(burst.count)];
          ctx.fillRect(burst.x + Math.cos(i * 1.05) * burst.age * 85,
            burst.y + Math.sin(i * 1.05) * burst.age * 85, 4, 4);
        }
      }
      ctx.globalAlpha = 1;
    }
    const charged = this.hits % 4 === 3;
    ctx.fillStyle = charged ? "#ffcf72" : "#fff";
    disc(x, y, this.radius);
    const segment = 2 * this.halfPaddle / 4;
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = charged || i < this.hits % 4 ? "#ffcf72" : "#70eaff";
      ctx.fillRect(this.paddle - this.halfPaddle + i * segment, this.floor, segment - 2, this.radius * 1.5);
    }
  }
}
