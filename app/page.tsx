"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ThemeController from "./components/ThemeController";
import DiceContainer from "./components/DiceContainer";

export default function Home() {
  const numDice = 5;
  const generateDie = useCallback(() => Math.floor(Math.random() * 6) + 1, []);
  const generateAllDice = useCallback(
    () => Array.from({ length: numDice }, () => generateDie()),
    [generateDie, numDice]
  );
  const [diceValues, setDiceValues] = useState<number[]>(() =>
    generateAllDice()
  );
  const [heldFlags, setHeldFlags] = useState<boolean[]>(() =>
    Array.from({ length: numDice }, () => false)
  );
  const [rollCount, setRollCount] = useState<number>(0);
  const [isRolling, setIsRolling] = useState<boolean>(false);
  const [ticksRemaining, setTicksRemaining] = useState<number>(0);
  const rollingIntervalRef = useRef<number | null>(null);
  const rollingTimeoutRef = useRef<number | null>(null);

  const numHeld = useMemo(
    () => heldFlags.filter((isHeld) => isHeld).length,
    [heldFlags]
  );

  const startRolling = useCallback(() => {
    if (isRolling) return;
    setIsRolling(true);
    setRollCount((c) => c + 1);
    // clear previous timers
    if (rollingIntervalRef.current) {
      window.clearInterval(rollingIntervalRef.current);
      rollingIntervalRef.current = null;
    }
    if (rollingTimeoutRef.current) {
      window.clearTimeout(rollingTimeoutRef.current);
      rollingTimeoutRef.current = null;
    }
    // randomize unheld dice during spin
    rollingIntervalRef.current = window.setInterval(() => {
      setDiceValues((current) =>
        current.map((value, index) =>
          heldFlags[index] ? value : generateDie()
        )
      );
    }, 120);
    // run for ~3 seconds, then settle to a final random value and stop
    rollingTimeoutRef.current = window.setTimeout(() => {
      if (rollingIntervalRef.current) {
        window.clearInterval(rollingIntervalRef.current);
        rollingIntervalRef.current = null;
      }
      // set final values once
      setDiceValues((current) =>
        current.map((value, index) =>
          heldFlags[index] ? value : generateDie()
        )
      );
      setIsRolling(false);
      setTicksRemaining(0);
      rollingTimeoutRef.current = null;
    }, 3000);
  }, [generateDie, heldFlags, isRolling]);

  const resetDice = useCallback(() => {
    // clear any existing timers
    if (rollingIntervalRef.current) {
      window.clearInterval(rollingIntervalRef.current);
      rollingIntervalRef.current = null;
    }
    if (rollingTimeoutRef.current) {
      window.clearTimeout(rollingTimeoutRef.current);
      rollingTimeoutRef.current = null;
    }
    // prepare reset state and animate spin for ~3s
    setHeldFlags(Array.from({ length: numDice }, () => false));
    setRollCount(0);
    setIsRolling(true);
    rollingIntervalRef.current = window.setInterval(() => {
      setDiceValues(Array.from({ length: numDice }, () => generateDie()));
    }, 120);
    rollingTimeoutRef.current = window.setTimeout(() => {
      if (rollingIntervalRef.current) {
        window.clearInterval(rollingIntervalRef.current);
        rollingIntervalRef.current = null;
      }
      setDiceValues(generateAllDice());
      setIsRolling(false);
      setTicksRemaining(0);
      rollingTimeoutRef.current = null;
    }, 3000);
  }, [generateAllDice, generateDie, numDice]);

  const toggleHold = useCallback((index: number) => {
    setHeldFlags((current) =>
      current.map((isHeld, i) => (i === index ? !isHeld : isHeld))
    );
  }, []);

  // cleanup interval on unmount
  useEffect(() => {
    return () => {
      if (rollingIntervalRef.current) {
        window.clearInterval(rollingIntervalRef.current);
        rollingIntervalRef.current = null;
      }
      if (rollingTimeoutRef.current) {
        window.clearTimeout(rollingTimeoutRef.current);
        rollingTimeoutRef.current = null;
      }
    };
  }, []);
  return (
    <main className="min-h-screen w-full font-sans bg-base-100">
      {/* Navbar */}
      <div className="navbar bg-base-100/80 backdrop-blur supports-[backdrop-filter]:bg-base-100/70 border-b border-base-200">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">Kniffel Extreme</a>
        </div>
        <div className="flex-row items-center flex">
          <a className="btn btn-sm btn-ghost">How to play</a>
          <a className="btn btn-sm btn-primary ml-2">Play now</a>
          <div className="ml-4">
            <ThemeController />
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="hero py-16">
        <div className="hero-content flex-col lg:flex-row gap-10">
          <div className="max-w-xl">
            <h1 className="text-5xl font-bold leading-tight">
              Go beyond classic Kniffel
            </h1>
            <p className="py-6 text-base-content/80">
              Build your own dice rules, play standard or extreme modes, and
              challenge friends in realtime multiplayer. Create mixed streets
              like <span className="badge badge-neutral">1,3,5,6</span> or
              invent entirely new combos.
            </p>
            <div className="flex flex-wrap gap-3">
              <a className="btn btn-primary">Start a game</a>
              <a className="btn btn-outline">Join with code</a>
            </div>
          </div>
          <div className="w-full max-w-2xl">
            <div className="mockup-window border bg-base-200/60">
              <div className="p-6 bg-base-100">
                {/* 3D Dice Container */}
                <DiceContainer
                  diceValues={diceValues}
                  heldFlags={heldFlags}
                  isRolling={isRolling}
                />

                {/* Hold buttons */}
                <div className="grid grid-cols-5 gap-3 mt-4">
                  {diceValues.map((value, i) => {
                    const isHeld = heldFlags[i];
                    return (
                      <button
                        key={i}
                        className={
                          "btn btn-xs " +
                          (isHeld ? "btn-secondary" : "btn-outline")
                        }
                        onClick={() => toggleHold(i)}
                        disabled={isRolling}
                        aria-pressed={isHeld}
                      >
                        {isHeld ? "Held" : "Hold"}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    className="btn btn-sm btn-secondary"
                    onClick={startRolling}
                    disabled={isRolling}
                  >
                    {isRolling ? (
                      <>
                        <span className="loading loading-spinner loading-xs mr-1" />
                        Rolling
                      </>
                    ) : (
                      "Roll"
                    )}
                  </button>
                  <button
                    className="btn btn-sm btn-ghost"
                    onClick={resetDice}
                    disabled={isRolling}
                  >
                    Reset
                  </button>
                  <div className="badge badge-outline">Rolls: {rollCount}</div>
                  <div className="badge badge-neutral">Held: {numHeld}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card bg-base-200">
              <div className="card-body">
                <h3 className="card-title">Custom rule builder</h3>
                <p>
                  Create mixed streets and unique scoring categories with ease.
                </p>
              </div>
            </div>
            <div className="card bg-base-200">
              <div className="card-body">
                <h3 className="card-title">Classic & Extreme</h3>
                <p>
                  Play regular Kniffel or push limits with extreme variants.
                </p>
              </div>
            </div>
            <div className="card bg-base-200">
              <div className="card-body">
                <h3 className="card-title">Multiplayer</h3>
                <p>Invite friends, share a room code, and play in real time.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 border-t border-base-300">
        <div className="container mx-auto px-4">
          <div className="card bg-base-200 lg:card-side">
            <div className="card-body items-center lg:items-start">
              <h2 className="card-title text-2xl">Ready to roll?</h2>
              <p className="text-base-content/80">
                Host a lobby or join with a code. No account required.
              </p>
              <div className="card-actions">
                <button className="btn btn-primary">Host lobby</button>
                <button className="btn">Join game</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
