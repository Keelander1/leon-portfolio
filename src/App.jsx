import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  BrainCircuit,
  Cpu,
  Gauge,
  Pause,
  Play,
  Rocket,
  RotateCcw,
  ShieldCheck,
  Target,
  Trophy,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";

const linkedinUrl = "https://www.linkedin.com/in/leon-simonis-7405ba274?utm_source=share_via&utm_content=profile&utm_medium=member_ios";

const projects = [
  {
    title: "Vehicle Automation Interface",
    tag: "Embedded / CAN / Systems",
    text: "Developed software interfaces to control vehicle functions from external systems, combining CAN communication, safety concepts and hardware-software integration.",
    tech: ["C++", "CAN", "Embedded", "System Integration"],
  },
  {
    title: "Hydraulic MPC Controller with Kalman Observer",
    tag: "Control Engineering / State Space",
    text: "Designed a model predictive controller for a hydraulic system using state-space modeling, observer-based state estimation and Kalman filtering for robust control under disturbances.",
    tech: ["MPC", "Kalman Filter", "State Observer", "MATLAB/Simulink"],
  },
  {
    title: "Darts Recognition App",
    tag: "Computer Vision / Flutter",
    text: "Concept for camera-based dartboard scoring using object detection, mobile integration and manual correction for real-world use.",
    tech: ["Flutter", "YOLO", "Computer Vision", "Mobile"],
  },
  {
    title: "Smart Home Agent",
    tag: "Agentic AI / Automation",
    text: "Exploration of Python-based agents and Home Assistant workflows for practical smart-home automation tasks.",
    tech: ["Python", "LangGraph", "Home Assistant", "Automation"],
  },
];

const skillGroups = [
  {
    icon: <Gauge className="h-5 w-5" />,
    title: "Control & Modeling",
    items: ["Control engineering", "Dynamic systems", "State-space models", "MATLAB / Simulink", "Kalman filter concepts"],
  },
  {
    icon: <Cpu className="h-5 w-5" />,
    title: "Embedded & Software",
    items: ["C++", "Python", "Embedded systems", "Linux basics", "Hardware-software integration"],
  },
  {
    icon: <Wrench className="h-5 w-5" />,
    title: "Systems Engineering",
    items: ["Requirements", "Testing", "Vehicle systems", "CAN bus", "Safety-oriented development"],
  },
];

const achievements = [
  {
    title: "Winner – 24h BMW Innovation Challenge",
    tag: "Innovation / Prototyping / Team Challenge",
    text: "Won a 24-hour innovation challenge hosted by BMW, working under time pressure to develop and present a technical concept in a competitive team environment.",
  },
  {
    title: "NXP Cup Participation",
    tag: "Embedded Systems / Autonomous Driving / Competition",
    text: "Participated in the NXP Cup, applying embedded systems, autonomous driving concepts and control-oriented software development in a competitive engineering context.",
  },
];

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function Card({ children, className = "" }) {
  return (
    <div className={`rounded-2xl border border-slate-800 bg-slate-900/60 shadow-xl shadow-slate-950/30 ${className}`}>
      {children}
    </div>
  );
}

function SectionHeader({ label, title, children }) {
  return (
    <div className="mb-8">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">{label}</p>
      <h2 className="mt-2 text-3xl font-bold text-white">{title}</h2>
      {children ? <p className="mt-3 max-w-3xl text-slate-400">{children}</p> : null}
    </div>
  );
}

function Pill({ children }) {
  return <span className="rounded-full border border-slate-700 bg-slate-950 px-3 py-1 text-xs text-slate-300">{children}</span>;
}

function LinkButton({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900/60 px-4 py-2 text-sm font-medium text-slate-100 transition hover:bg-slate-800"
    >
      {children}
    </a>
  );
}

function ActionButton({ children, onClick, variant = "solid" }) {
  const style =
    variant === "outline"
      ? "border border-slate-700 bg-slate-950 text-slate-100 hover:bg-slate-800"
      : "bg-cyan-400 text-slate-950 hover:bg-cyan-300";

  return (
    <button onClick={onClick} className={`inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition ${style}`}>
      {children}
    </button>
  );
}

function Telemetry({ label, value, color = "text-cyan-300" }) {
  return (
    <div className="rounded-xl bg-slate-950 p-3 text-center">
      <div className="text-xs text-slate-500">{label}</div>
      <div className={`mt-1 text-xl font-semibold ${color}`}>{value}</div>
    </div>
  );
}

function ControlSlider({ label, value, setValue, min, max, step }) {
  return (
    <label className="mb-4 block">
      <div className="mb-2 flex items-center justify-between gap-3 text-sm">
        <span className="text-slate-300">{label}</span>
        <span className="rounded-lg bg-slate-950 px-2 py-1 font-mono text-cyan-300">{Number(value).toFixed(2)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
        className="w-full accent-cyan-300"
      />
    </label>
  );
}

function UavStabilizationLab() {
  const [running, setRunning] = useState(false);
  const [targetRoll, setTargetRoll] = useState(0);
  const [kp, setKp] = useState(4.2);
  const [ki, setKi] = useState(0.18);
  const [kd, setKd] = useState(1.35);
  const [roll, setRoll] = useState(0);
  const [rate, setRate] = useState(0);
  const [control, setControl] = useState(0);
  const [disturbance, setDisturbance] = useState(0);
  const [history, setHistory] = useState([{ t: 0, roll: 0, target: 0 }]);

  const stateRef = useRef({ roll: 0, rate: 0, disturbance: 0 });
  const targetRef = useRef(0);
  const integralRef = useRef(0);
  const lastErrorRef = useRef(0);
  const timeRef = useRef(0);

  useEffect(() => {
    stateRef.current.roll = roll;
  }, [roll]);

  useEffect(() => {
    stateRef.current.rate = rate;
  }, [rate]);

  useEffect(() => {
    stateRef.current.disturbance = disturbance;
  }, [disturbance]);

  useEffect(() => {
    targetRef.current = targetRoll;
  }, [targetRoll]);

  useEffect(() => {
    if (!running) return;

    const id = setInterval(() => {
      const dt = 0.02;
      timeRef.current += dt;

      const currentRoll = stateRef.current.roll;
      const currentRate = stateRef.current.rate;
      const currentDisturbance = stateRef.current.disturbance;
      const currentTarget = targetRef.current;

      const error = currentTarget - currentRoll;
      integralRef.current = clamp(integralRef.current + error * dt, -12, 12);
      const derivative = (error - lastErrorRef.current) / dt;
      lastErrorRef.current = error;

      const rawControl = kp * error + ki * integralRef.current + kd * derivative;
      const limitedControl = clamp(rawControl, -95, 95);

      const inertia = 0.85;
      const damping = 1.18;
      const controlGain = 0.72;
      const angularAcceleration = (controlGain * limitedControl + currentDisturbance - damping * currentRate) / inertia;

      const nextRate = clamp(currentRate + angularAcceleration * dt, -140, 140);
      const nextRoll = clamp(currentRoll + nextRate * dt, -45, 45);
      const nextDisturbance = currentDisturbance * 0.965;

      stateRef.current = { roll: nextRoll, rate: nextRate, disturbance: nextDisturbance };

      setRoll(nextRoll);
      setRate(nextRate);
      setControl(limitedControl);
      setDisturbance(nextDisturbance);
      setHistory((oldHistory) => [...oldHistory, { t: timeRef.current, roll: nextRoll, target: currentTarget }].slice(-120));
    }, 20);

    return () => clearInterval(id);
  }, [running, kp, ki, kd]);

  const changeTarget = (step) => {
    const nextTarget = clamp(targetRef.current + step, -25, 25);
    targetRef.current = nextTarget;
    setTargetRoll(nextTarget);
    setRunning(true);
  };

  const injectDisturbance = (moment) => {
    const next = clamp(stateRef.current.disturbance + moment, -120, 120);
    stateRef.current.disturbance = next;
    setDisturbance(next);
    setRunning(true);
  };

  const reset = () => {
    setRunning(false);
    stateRef.current = { roll: 0, rate: 0, disturbance: 0 };
    targetRef.current = 0;
    integralRef.current = 0;
    lastErrorRef.current = 0;
    timeRef.current = 0;
    setTargetRoll(0);
    setRoll(0);
    setRate(0);
    setControl(0);
    setDisturbance(0);
    setHistory([{ t: 0, roll: 0, target: 0 }]);
  };

  const stabilityScore = useMemo(() => {
    const trackingPenalty = Math.abs(targetRoll - roll) * 2.2;
    const ratePenalty = Math.abs(rate) * 0.25;
    const effortPenalty = Math.abs(control) * 0.11;
    return Math.round(clamp(100 - trackingPenalty - ratePenalty - effortPenalty, 0, 100));
  }, [targetRoll, roll, rate, control]);

  const status = useMemo(() => {
    const error = Math.abs(targetRoll - roll);
    if (error < 2 && Math.abs(rate) < 6) return { label: "Tracking target", color: "text-emerald-300", icon: ShieldCheck };
    if (error < 8) return { label: "Recovering", color: "text-cyan-300", icon: Activity };
    if (error < 18) return { label: "High tracking error", color: "text-amber-300", icon: Wind };
    return { label: "Critical attitude", color: "text-red-300", icon: Zap };
  }, [targetRoll, roll, rate]);

  const StatusIcon = status.icon;

  const width = 560;
  const height = 190;
  const yMin = -45;
  const yMax = 45;

  const yFromAngle = (angle) => height - ((angle - yMin) / (yMax - yMin)) * height;
  const targetY = clamp(yFromAngle(targetRoll), 0, height);

  const rollLine = history
    .map((point, index) => {
      const x = (index / Math.max(history.length - 1, 1)) * width;
      const y = clamp(yFromAngle(point.roll), 0, height);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const targetLine = history
    .map((point, index) => {
      const x = (index / Math.max(history.length - 1, 1)) * width;
      const y = clamp(yFromAngle(point.target), 0, height);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <Card className="overflow-hidden bg-slate-950/80 shadow-2xl shadow-cyan-950/40">
      <div className="grid gap-0 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="p-6 sm:p-8">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-cyan-400/10 p-3 text-cyan-300">
              <Activity className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-white">UAV Attitude Stabilization Lab</h3>
              <p className="text-sm text-slate-400">Command target roll, inject wind disturbances and watch the controller recover.</p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 p-5">
            <div className="absolute inset-0 opacity-30">
              <div className="absolute left-8 top-10 h-20 w-40 rounded-full bg-cyan-400/10 blur-2xl" />
              <div className="absolute bottom-10 right-8 h-24 w-48 rounded-full bg-violet-500/10 blur-2xl" />
            </div>

            <div className="relative flex h-72 items-center justify-center">
              <div className="absolute left-6 top-6 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs text-amber-200">target roll: {targetRoll.toFixed(0)}°</div>
              <div className="absolute right-6 top-6 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">wind moment: {disturbance.toFixed(1)} Nm</div>

              <motion.div animate={{ rotate: roll }} transition={{ type: "spring", stiffness: 95, damping: 16 }} className="relative h-28 w-80">
                <div className="absolute left-1/2 top-1/2 h-5 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-200 shadow-lg shadow-cyan-400/20" />
                <div className="absolute left-8 top-1/2 h-3 w-24 -translate-y-1/2 rounded-full bg-cyan-300" />
                <div className="absolute right-8 top-1/2 h-3 w-24 -translate-y-1/2 rounded-full bg-cyan-300" />
                <div className="absolute left-0 top-1/2 h-16 w-16 -translate-y-1/2 rounded-full border-4 border-cyan-300/80 bg-slate-950 shadow-lg shadow-cyan-400/20" />
                <div className="absolute right-0 top-1/2 h-16 w-16 -translate-y-1/2 rounded-full border-4 border-cyan-300/80 bg-slate-950 shadow-lg shadow-cyan-400/20" />
                <div className="absolute left-4 top-1/2 h-1 w-8 -translate-y-1/2 bg-cyan-100" />
                <div className="absolute right-4 top-1/2 h-1 w-8 -translate-y-1/2 bg-cyan-100" />
                <div className="absolute left-1/2 top-1/2 h-11 w-20 -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-slate-600 bg-slate-900 shadow-xl">
                  <div className="mx-auto mt-3 h-2 w-10 rounded-full bg-cyan-300" />
                  <div className="mx-auto mt-2 h-2 w-6 rounded-full bg-violet-300" />
                </div>
              </motion.div>
            </div>

            <div className="relative mt-2 rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
              <svg viewBox={`0 0 ${width} ${height}`} className="h-48 w-full overflow-visible rounded-xl bg-slate-950">
                {[0, 1, 2, 3, 4].map((i) => (
                  <line key={i} x1="0" x2={width} y1={(i * height) / 4} y2={(i * height) / 4} stroke="#1e293b" strokeWidth="1" />
                ))}
                <line x1="0" x2={width} y1={targetY} y2={targetY} stroke="#f59e0b" strokeWidth="2" strokeDasharray="6 6" />
                <polyline points={targetLine} fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
                <polyline points={rollLine} fill="none" stroke="#22d3ee" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                <span>Roll angle response</span>
                <span className="text-amber-300">orange = commanded target</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 bg-slate-900/50 p-6 sm:p-8 xl:border-l xl:border-t-0">
          <div className="mb-5 flex flex-wrap gap-3">
            <ActionButton onClick={() => setRunning((value) => !value)}>
              {running ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
              {running ? "Pause" : "Start"}
            </ActionButton>
            <ActionButton onClick={reset} variant="outline">
              <RotateCcw className="mr-2 h-4 w-4" /> Reset
            </ActionButton>
          </div>

          <div className="mb-3 grid grid-cols-2 gap-3">
            <ActionButton onClick={() => changeTarget(-5)} variant="outline">
              <Target className="mr-2 h-4 w-4" /> Target down
            </ActionButton>
            <ActionButton onClick={() => changeTarget(5)} variant="outline">
              <Target className="mr-2 h-4 w-4" /> Target up
            </ActionButton>
          </div>

          <div className="mb-6 grid grid-cols-2 gap-3">
            <ActionButton onClick={() => injectDisturbance(-75)} variant="outline">
              <Wind className="mr-2 h-4 w-4" /> Wind left
            </ActionButton>
            <ActionButton onClick={() => injectDisturbance(75)} variant="outline">
              <Wind className="mr-2 h-4 w-4" /> Wind right
            </ActionButton>
          </div>

          <ControlSlider label="Kp · attitude stiffness" value={kp} setValue={setKp} min={0} max={10} step={0.1} />
          <ControlSlider label="Ki · trim correction" value={ki} setValue={setKi} min={0} max={2} step={0.05} />
          <ControlSlider label="Kd · rate damping" value={kd} setValue={setKd} min={0} max={4} step={0.05} />

          <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
            <Telemetry label="Target roll" value={`${targetRoll.toFixed(0)}°`} color="text-amber-300" />
            <Telemetry label="Roll angle" value={`${roll.toFixed(1)}°`} color="text-cyan-300" />
            <Telemetry label="Roll rate" value={`${rate.toFixed(1)}°/s`} color="text-violet-300" />
            <Telemetry label="Stability score" value={`${stabilityScore}`} color="text-emerald-300" />
          </div>

          <div className="mt-5 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm text-cyan-50">
            <div className={`mb-2 flex items-center gap-2 font-semibold ${status.color}`}>
              <StatusIcon className="h-4 w-4" /> {status.label}
            </div>
            <p className="text-slate-300">This demo simulates a commanded UAV roll controller. Change the target attitude, inject wind disturbances and observe how the PID controller tracks the commanded roll angle.</p>
          </div>

          <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-950 p-4 text-xs leading-6 text-slate-400">
            <div className="mb-1 font-semibold text-slate-200">Model:</div>
            <code>J · φ̈ = M_control + M_disturbance − d · φ̇</code>
            <div className="mt-2 font-semibold text-slate-200">Controller:</div>
            <code>u = Kp·e + Ki∫e dt + Kd·de/dt</code>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default function PortfolioPrototype() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#164e63_0,transparent_35%),radial-gradient(circle_at_bottom_right,#312e81_0,transparent_35%)] opacity-70" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-200">
              <Rocket className="h-4 w-4" /> Portfolio for Control, Embedded & Autonomous Systems
            </div>
            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl">Leon Simonis</h1>
            <p className="mt-5 max-w-3xl text-xl leading-8 text-slate-300">Control Systems Engineer and Embedded Software Developer with a focus on dynamic systems, vehicle automation, simulation and hardware-software integration.</p>
            <div className="mt-8">
              <LinkButton href={linkedinUrl}>
                LinkedIn
              </LinkButton>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">Profile</p>
            <h2 className="mt-2 text-3xl font-bold text-white">Engineering Focus</h2>
          </div>
          <p className="hidden max-w-xl text-right text-slate-400 md:block">A compact portfolio layout for control engineering, embedded software and autonomous systems.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {skillGroups.map((group) => (
            <Card key={group.title}>
              <div className="p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">{group.icon}</div>
                <h3 className="text-xl font-semibold text-white">{group.title}</h3>
                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {group.items.map((item) => <li key={item}>• {item}</li>)}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14">
        <SectionHeader label="Challenges" title="Innovation & Engineering Competitions">Practical engineering experience gained through competitive innovation, embedded systems and autonomous vehicle challenges.</SectionHeader>
        <div className="grid gap-5 md:grid-cols-2">
          {achievements.map((item) => (
            <Card key={item.title}>
              <div className="p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300"><Trophy className="h-5 w-5" /></div>
                <div className="mb-3 text-sm font-semibold text-cyan-300">{item.tag}</div>
                <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-slate-300">{item.text}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14">
        <SectionHeader label="Projects" title="Selected Work & Side Projects" />
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <Card key={project.title}>
              <div className="p-6">
                <div className="mb-3 text-sm font-semibold text-cyan-300">{project.tag}</div>
                <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-slate-300">{project.text}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => <Pill key={tech}>{tech}</Pill>)}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14">
        <SectionHeader label="Interactive Demo" title="Flight Control">Interactive UAV attitude control demo with target tracking, disturbance rejection and real-time telemetry.</SectionHeader>
        <UavStabilizationLab />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 pb-24">
        <Card className="border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-violet-500/10">
          <div className="p-8">
            <div className="mb-2 flex items-center gap-2 text-cyan-300"><BrainCircuit className="h-5 w-5" /> Professional Profile</div>
            <h2 className="text-3xl font-bold text-white">Control Engineering, Embedded Systems & Autonomous Systems.</h2>
            <p className="mt-3 text-slate-300">Interested in control engineering, embedded systems, autonomous systems and model-based development.</p>
            <p className="mt-3 text-slate-400">For further professional information and networking, please connect with me on LinkedIn.</p>
          </div>
        </Card>
      </section>
    </main>
  );
}