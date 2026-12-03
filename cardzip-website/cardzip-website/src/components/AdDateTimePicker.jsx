import { useMemo, useState } from 'react'
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react'

const formatDateInput = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const timeOptions = Array.from({ length: 48 }, (_, index) => {
  const hour = String(Math.floor(index / 2)).padStart(2, '0')
  const minute = index % 2 ? '30' : '00'
  return `${hour}:${minute}`
})

export default function AdDateTimePicker({ value, onChange }) {
  const [calendarOpen, setCalendarOpen] = useState(false)
  const [calendarMonth, setCalendarMonth] = useState(() => new Date())
  const [selectedTime, setSelectedTime] = useState(() => value?.slice(11, 16) || '')
  const selectedDate = value?.slice(0, 10) || ''
  const today = formatDateInput(new Date())
  const days = useMemo(() => {
    const firstDay = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1).getDay()
    const count = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 0).getDate()
    return [...Array(firstDay).fill(null), ...Array.from({ length: count }, (_, index) => index + 1)]
  }, [calendarMonth])

  const selectDate = (date) => {
    const nextTime = selectedTime || '09:00'
    onChange(`${date}T${nextTime}`)
    setSelectedTime(nextTime)
    setCalendarOpen(false)
  }

  const selectTime = (time) => {
    setSelectedTime(time)
    if (selectedDate) onChange(`${selectedDate}T${time}`)
  }

  return (
    <div className="advertise-date-time-picker">
      <span className="advertise-date-time-label">Requested send date and time</span>
      <div className="advertise-date-time-controls">
        <div className="advertise-calendar-wrap">
          <button type="button" className="advertise-date-button" aria-expanded={calendarOpen} onClick={() => setCalendarOpen((open) => !open)}>
            <CalendarDays size={16} />
            {selectedDate ? new Date(`${selectedDate}T12:00:00`).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Choose date'}
          </button>
          {calendarOpen && <div className="advertise-calendar" role="dialog" aria-label="Choose send date">
            <div className="advertise-calendar-navigation">
              <button type="button" aria-label="Previous month" onClick={() => setCalendarMonth((month) => new Date(month.getFullYear(), month.getMonth() - 1, 1))}><ChevronLeft size={17} /></button>
              <strong>{calendarMonth.toLocaleDateString('en-NG', { month: 'long', year: 'numeric' })}</strong>
              <button type="button" aria-label="Next month" onClick={() => setCalendarMonth((month) => new Date(month.getFullYear(), month.getMonth() + 1, 1))}><ChevronRight size={17} /></button>
            </div>
            <div className="advertise-calendar-grid">
              {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => <span className="weekday" key={day}>{day}</span>)}
              {days.map((day, index) => {
                if (!day) return <span className="calendar-blank" key={`blank-${index}`} />
                const date = formatDateInput(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), day))
                return <button type="button" key={date} disabled={date < today} className={date === selectedDate ? 'selected' : ''} onClick={() => selectDate(date)}>{day}</button>
              })}
            </div>
          </div>}
        </div>
        <select aria-label="Choose send time" value={selectedTime} onChange={(event) => selectTime(event.target.value)}>
          <option value="">Choose time</option>
          {timeOptions.map((time) => <option value={time} key={time}>{new Date(`2000-01-01T${time}`).toLocaleTimeString('en-NG', { hour: 'numeric', minute: '2-digit' })}</option>)}
        </select>
      </div>
    </div>
  )
}
