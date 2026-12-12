import { useState, useEffect, useRef } from 'react';
import { getBirthdayStatus, formatCountdown } from './birthdayUtils.js';

function App() {
  const [birthdays, setBirthdays] = useState(() => {
    const saved = localStorage.getItem('birthdays');
    if (saved) {
      return JSON.parse(saved);
    }
    return [];
  });

  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [now, setNow] = useState(Date.now());
  const [alerts, setAlerts] = useState([]);
  const alertedIds = useRef([]);

  useEffect(() => {
    localStorage.setItem('birthdays', JSON.stringify(birthdays));
  }, [birthdays]);

  useEffect(() => {
    console.log('start');
    const timer = setInterval(() => {
      console.log('tick');
      setNow(Date.now());
    }, 1000);

    return () => {
      console.log('stop');
      clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    const newAlerts = [];

    for (let i = 0; i < birthdays.length; i++) {
      const b = birthdays[i];
      const status = getBirthdayStatus(b, now);

      if (status.isToday && !alertedIds.current.includes(b.id)) {
        alertedIds.current.push(b.id);
        newAlerts.push(b);
      }
    }

    if (newAlerts.length > 0) {
      setAlerts((prev) => [...prev, ...newAlerts]);
    }
  }, [now, birthdays]);

  function handleAddBirthday(e) {
    e.preventDefault();
    if (!name.trim() || !date || !time) {
      return;
    }

    let nextId = 0;
    for (let i = 0; i < birthdays.length; i++) {
      if (birthdays[i].id >= nextId) {
        nextId = birthdays[i].id + 1;
      }
    }

    const newBirthday = {
      id: nextId,
      name: name.trim(),
      date: date,
      time: time,
    };

    setBirthdays((prev) => [...prev, newBirthday]);
    setName('');
    setDate('');
    setTime('');
  }

  function handleDeleteBirthday(id) {
    setBirthdays((prev) => prev.filter((b) => b.id !== id));
    setAlerts((prev) => prev.filter((b) => b.id !== id));
    alertedIds.current = alertedIds.current.filter((savedId) => savedId !== id);
  }

  function handleDismissAlert(id) {
    setAlerts((prev) => prev.filter((b) => b.id !== id));
  }

  const sortedBirthdays = [...birthdays].sort((a, b) => {
    const statusA = getBirthdayStatus(a, now);
    const statusB = getBirthdayStatus(b, now);
    return statusA.msLeft - statusB.msLeft;
  });

  return (
    <main className="container">
      <h1>Birthday Reminder</h1>

      {alerts.map((b) => (
        <div
          key={b.id}
          style={{
            background: '#fef08a',
            border: '1px solid #eab308',
            padding: '0.75rem 1rem',
            marginBottom: '1rem',
            borderRadius: '6px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <strong>It's {b.name}'s birthday!</strong>
          <button type="button" onClick={() => handleDismissAlert(b.id)}>
            Dismiss
          </button>
        </div>
      ))}

      <form className="add" onSubmit={handleAddBirthday}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          required
        />
        <button type="submit">Add</button>
      </form>

      <ul className="list">
        {sortedBirthdays.map((b) => {
          const status = getBirthdayStatus(b, now);
          return (
            <li
              key={b.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <strong>{b.name}</strong> - {b.date} at {b.time} (
                {status.isToday
                  ? 'Happy birthday!'
                  : formatCountdown(status.msLeft)}
                )
              </div>
              <button type="button" onClick={() => handleDeleteBirthday(b.id)}>
                Delete
              </button>
            </li>
          );
        })}
      </ul>
    </main>
  );
}

export default App;
