"use strict";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase.js";

const ORBIT_ORDER = ["mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune"];

function orbitRank(planet) {
  const index = ORBIT_ORDER.indexOf(String(planet.name).toLowerCase());
  return index === -1 ? ORBIT_ORDER.length : index;
}

export default function usePlanets(enabled) {
  const [planets, setPlanets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }
    let cancelled = false;

    async function loadPlanets() {
      try {
        const snapshot = await getDocs(collection(db, "planetdata"));
        const loaded = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        loaded.sort((a, b) => orbitRank(a) - orbitRank(b));
        if (!cancelled) {
          setPlanets(loaded);
          setError("");
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPlanets();
    return () => {
      cancelled = true;
    };
  }, [enabled]);

  return { planets, loading, error };
}
