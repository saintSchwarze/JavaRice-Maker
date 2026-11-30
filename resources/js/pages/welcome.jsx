import { Head } from '@inertiajs/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
    ArrowRight,
    Check,
    Clock3,
    Github,
    Minus,
    Plus,
    RotateCcw,
    Volume2,
    VolumeX,
} from 'lucide-react';

const ingredients = [
    {
        id: 'rice',
        amount: 4,
        unit: 'cups',
        name: 'cold, cooked rice',
        note: '',
        essential: true,
    },
    {
        id: 'oil',
        amount: 1,
        unit: 'tbsp',
        name: 'cooking oil',
        note: '',
        essential: true,
    },
    {
        id: 'butter',
        amount: 1,
        unit: 'tbsp',
        name: 'butter or margarine',
        note: '',
        essential: true,
    },
    {
        id: 'shallot',
        amount: 2,
        unit: '',
        name: 'shallots, finely chopped',
        note: '',
        essential: true,
    },
    {
        id: 'garlic',
        amount: 3,
        unit: 'cloves',
        name: 'garlic, minced',
        note: '',
        essential: true,
    },
    {
        id: 'turmeric',
        amount: 1,
        unit: 'tsp',
        name: 'ground turmeric',
        note: '',
        essential: true,
    },
    {
        id: 'annatto',
        amount: 0.5,
        unit: 'tsp',
        name: 'annatto powder (atsuete)',
        note: '',
        essential: true,
    },
    {
        id: 'soy',
        amount: 1,
        unit: 'tbsp',
        name: 'soy sauce',
        note: '',
        essential: true,
    },
    {
        id: 'salt',
        amount: 0,
        unit: '',
        name: 'salt & black pepper',
        note: '',
        essential: true,
    },
    {
        id: 'onion',
        amount: 0,
        unit: '',
        name: 'green onions or fried garlic',
        note: '',
        essential: false,
    },
];

const steps = [
    {
        title: 'Break up the rice',
        time: 1,
        description:
            'Loosen the cold rice with clean hands or a fork. Separate the clumps now; they are much harder to negotiate with in a hot pan.',
        cue: 'Cold, day-old rice fries up fluffy instead of mushy.',
    },
    {
        title: 'Saute the aromatics',
        time: 2,
        description:
            'Heat oil and butter in a wok or large skillet over medium-high heat. Add shallots and garlic and stir until soft and fragrant.',
        cue: 'If you have bell pepper, it can join the party here.',
    },
    {
        title: 'Color your rice',
        time: 1,
        description:
            'Add turmeric and annatto. Stir for 30–60 seconds, until the oil turns a vivid golden orange.',
        cue: 'This is the moment the rice gets its signature color.',
    },
    {
        title: 'Toss',
        time: 2,
        description:
            'Add rice and toss until every grain is coated. Spread it across the pan for 45 seconds, then toss again.',
        cue: 'Give the rice some room in the pan for a little toasty magic.',
    },
    {
        title: 'Season & serve',
        time: 2,
        description:
            'Drizzle in soy sauce. Season with salt and pepper, then toss for 1–2 minutes until piping hot. Finish with green onion or fried garlic.',
        cue: 'Best served hot, alongside grilled meat or whatever you love.',
    },
];

function quantity(amount, servings) {
    if (amount === 0) return '';
    const value = (amount * servings) / 4;
    const whole = Math.floor(value);
    const fraction = value - whole;
    const fractions = { 0.25: '¼', 0.5: '½', 0.75: '¾' };
    const part =
        fractions[String(fraction)] ??
        (fraction ? String(Number(fraction.toFixed(2))) : '');
    return `${whole || ''}${part}` || String(value);
}

export default function Welcome() {
    const [servings, setServings] = useState(4);
    const [checked, setChecked] = useState([]);
    const [activeStep, setActiveStep] = useState(0);
    const [seconds, setSeconds] = useState(0);
    const [timerOn, setTimerOn] = useState(false);
    const [sound, setSound] = useState(false);
    const [started, setStarted] = useState(false);
    const [timerFinished, setTimerFinished] = useState(false);
    const previousSeconds = useRef(0);

    useEffect(() => {
        if (!timerOn || seconds <= 0) return;
        const timer = window.setTimeout(() => setSeconds((s) => s - 1), 1000);
        return () => window.clearTimeout(timer);
    }, [timerOn, seconds]);

    useEffect(() => {
        if (seconds === 0 && previousSeconds.current > 0) {
            setTimerOn(false);
            setTimerFinished(true);
            if (
                sound &&
                typeof window !== 'undefined' &&
                'AudioContext' in window
            ) {
                const audio = new window.AudioContext();
                const oscillator = audio.createOscillator();
                const gain = audio.createGain();
                oscillator.frequency.value = 660;
                gain.gain.value = 0.08;
                oscillator.connect(gain);
                gain.connect(audio.destination);
                oscillator.start();
                oscillator.stop(audio.currentTime + 0.2);
                oscillator.onended = () => void audio.close();
            }
        }
        previousSeconds.current = seconds;
    }, [seconds, sound]);

    const progress = useMemo(() => checked.length, [checked]);
    const toggleIngredient = (id) =>
        setChecked((items) =>
            items.includes(id)
                ? items.filter((item) => item !== id)
                : [...items, id],
        );
    const beginStep = (index) => {
        setStarted(true);
        setActiveStep(index);
        setTimerFinished(false);
        setTimerOn(false);
        setSeconds(steps[index].time * 60);
    };
    const formatTime = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

    return (
        <>
            <Head title="How to make Java Rice using Javascript." />
            <main className="rice-site">
                <nav className="topbar">
                    <a className="brand" href="#top">
                        <img
                            className="brand-avatar"
                            src="/images/saint-avatar.png"
                            alt=""
                        />{' '}
                        saintSchwarze
                    </a>
                    <a
                        className="github-button"
                        href="https://github.com/saintSchwarze"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <Github size={17} strokeWidth={2.2} />
                        <span>GitHub</span>
                        <ArrowRight className="github-arrow" size={15} />
                    </a>
                </nav>
                <section className="hero" id="top">
                    <div className="hero-copy">
                        <div className="eyebrow">
                            <span className="eyebrow-line" />
                        </div>
                        <h1>
                            How to make
                            <br />
                            <em>Java Rice.</em>
                        </h1>
                        <p className="hero-description">
                            Pwede ba gumawa ng Java Rice sa Javascript? Why not?
                        </p>
                        <a className="primary-button" href="#recipe">
                            Let’s make it <ArrowRight size={16} />
                        </a>
                        <div className="hero-meta">
                            <span>
                                <Clock3 size={15} /> 15–20 minutes
                            </span>
                            <i />
                        </div>
                    </div>
                    <div className="hero-art rice-photo-wrap">
                        <img
                            className="rice-photo"
                            src="/images/java-rice.jpg"
                            alt="A bowl of golden Java rice served with grilled chicken"
                        />
                    </div>
                    <div className="hero-bottom"></div>
                </section>

                <section className="recipe-section" id="recipe">
                    <div className="section-heading">
                        <div>
                            <div className="eyebrow">
                                <span className="eyebrow-line" />
                            </div>
                            <h2>Ingredients</h2>
                            <p>Obviously</p>
                        </div>
                        <div className="serving-control">
                            <span>MAKES</span>
                            <div className="serving-stepper">
                                <button
                                    aria-label="Fewer servings"
                                    onClick={() =>
                                        setServings((n) => Math.max(1, n - 1))
                                    }
                                >
                                    <Minus size={14} />
                                </button>
                                <strong>{servings}</strong>
                                <button
                                    aria-label="More servings"
                                    onClick={() =>
                                        setServings((n) => Math.min(12, n + 1))
                                    }
                                >
                                    <Plus size={14} />
                                </button>
                            </div>
                            <span>
                                {servings === 1 ? 'SERVING' : 'SERVINGS'}
                            </span>
                        </div>
                    </div>
                    <div className="recipe-grid">
                        <div className="ingredient-card">
                            <div className="card-topline">
                                <h3>List</h3>
                                <span>
                                    {progress}/{ingredients.length} ready
                                </span>
                            </div>
                            <div className="progress-track">
                                <i
                                    style={{
                                        width: `${(progress / ingredients.length) * 100}%`,
                                    }}
                                />
                            </div>
                            <div className="ingredient-list">
                                {ingredients.map((item) => (
                                    <button
                                        key={item.id}
                                        className={`ingredient-row ${checked.includes(item.id) ? 'is-checked' : ''}`}
                                        onClick={() =>
                                            toggleIngredient(item.id)
                                        }
                                    >
                                        <span className="check-box">
                                            {checked.includes(item.id) && (
                                                <Check size={13} />
                                            )}
                                        </span>
                                        <span className="ingredient-copy">
                                            <span>
                                                <b>
                                                    {quantity(
                                                        item.amount,
                                                        servings,
                                                    )}{' '}
                                                    {item.unit}
                                                </b>
                                                {item.amount > 0 ? ' ' : ''}
                                                {item.name}
                                                {!item.essential && (
                                                    <i className="optional-tag">
                                                        OPTIONAL
                                                    </i>
                                                )}
                                            </span>
                                            {item.note && (
                                                <small>{item.note}</small>
                                            )}
                                        </span>
                                    </button>
                                ))}
                            </div>
                            <div className="ingredient-footer">
                                <span></span>
                                <button
                                    onClick={() =>
                                        setChecked(
                                            checked.length ===
                                                ingredients.length
                                                ? []
                                                : ingredients.map((i) => i.id),
                                        )
                                    }
                                >
                                    {checked.length === ingredients.length
                                        ? 'Uncheck all'
                                        : 'Check all'}{' '}
                                    <ArrowRight size={13} />
                                </button>
                            </div>
                        </div>
                        <aside className="rice-tip">
                            <span className="tip-icon"></span>
                            <div className="eyebrow"></div>
                            <h3>
                                Why did i<br />
                                make <em>this?</em>
                            </h3>
                            <p>
                                One, why not? Two, to answer the question.
                                Three, I got too much free time on my hands.
                                Especially at work.
                            </p>
                            <div className="tip-signature">— saintSchwarze</div>
                            <div className="tip-scribble">〰</div>
                        </aside>
                    </div>
                </section>

                <section className="method-section" id="method">
                    <div className="method-intro">
                        <div className="eyebrow">
                            <span />{' '}
                        </div>
                        <h2>
                            Procedure
                            <br />
                        </h2>
                        <div className="method-stats">
                            <span>
                                <Clock3 size={16} /> 8 MINUTES
                            </span>
                        </div>
                    </div>
                    <div className="steps-list">
                        {steps.map((step, index) => (
                            <article
                                key={step.title}
                                className={`step-item ${activeStep === index && started ? 'step-active' : ''} ${index < activeStep && started ? 'step-done' : ''}`}
                            >
                                <button
                                    className="step-number"
                                    onClick={() => beginStep(index)}
                                    aria-label={`Start step ${index + 1}`}
                                >
                                    {index < activeStep && started ? (
                                        <Check size={17} />
                                    ) : (
                                        `0${index + 1}`
                                    )}
                                </button>
                                <div className="step-body">
                                    <div className="step-title-row">
                                        <h3>{step.title}</h3>
                                        <span>{step.time} MIN</span>
                                    </div>
                                    <p>{step.description}</p>
                                    <div className="step-cue">
                                        ✳ &nbsp; {step.cue}
                                    </div>
                                </div>
                                <button
                                    className="step-start"
                                    onClick={() => beginStep(index)}
                                >
                                    {activeStep === index && started
                                        ? 'Selected'
                                        : 'Start step'}{' '}
                                    <ArrowRight size={14} />
                                </button>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="timer-band">
                    <div className="timer-mark">✳</div>
                    <div className="timer-copy">
                        <div className="eyebrow"></div>
                        <h3>{started ? steps[activeStep].title : 'Timer'}</h3>
                        <p>
                            {started
                                ? steps[activeStep].cue
                                : 'Use this timer if you prefer keeping time.'}
                        </p>
                    </div>
                    <div className="timer-display">{formatTime}</div>
                    <button
                        className="timer-button"
                        onClick={() => {
                            if (!started) beginStep(0);
                            else if (!seconds) {
                                setSeconds(steps[activeStep].time * 60);
                                setTimerFinished(false);
                            }
                            setTimerOn(!timerOn);
                        }}
                    >
                        {timerOn
                            ? 'Pause timer'
                            : seconds === 0
                              ? 'Start timer'
                              : 'Resume timer'}{' '}
                        <ArrowRight size={15} />
                    </button>
                    <button
                        className="timer-icon-button"
                        aria-label="Reset timer"
                        onClick={() => {
                            setTimerOn(false);
                            setSeconds(
                                started ? steps[activeStep].time * 60 : 0,
                            );
                            setTimerFinished(false);
                        }}
                    >
                        <RotateCcw size={15} />
                    </button>
                    <button
                        className="timer-icon-button"
                        aria-label={sound ? 'Mute timer' : 'Enable timer sound'}
                        onClick={() => setSound(!sound)}
                    >
                        {sound ? <Volume2 size={15} /> : <VolumeX size={15} />}
                    </button>
                    {timerFinished && (
                        <span className="timer-finished">
                            Lovely! Check on your rice.
                        </span>
                    )}
                </section>

                <footer className="site-footer">
                    <a className="brand" href="#top">
                        <img
                            className="brand-avatar"
                            src="/images/saint-avatar.png"
                            alt=""
                        />{' '}
                        saintSchwarze
                    </a>
                    <span>Powered by Laravel</span>
                    <span>Written in Javascript.</span>
                </footer>
            </main>
        </>
    );
}
