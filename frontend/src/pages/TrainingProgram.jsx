import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const disciplines = [
  {
    id: 'karatedo',
    name: 'KarateDō',
    logo: '/images/logo-karatedo.jpg',
    curriculumTitle: 'KarateDō Shitō-Ryū Sosa-Kai Curriculum',
    introHeading: 'WELCOME TO THE SHITŌ-RYŪ SOSA-KAI DŌJŌ OF KNOWLEDGE,',
    description: 'KarateDō developed in Okinawa (沖縄), particularly in the regions of Naha, Shuri, and Tomari, whose martial traditions contributed to the evolution of this art. The Shitō-Ryū style was founded by Sōke Kenwa Mabuni, who originated from Shuri. Its name combines references to his teachers, Ankō Itosu and Kanryō Higaonna, while Ryū (流) means “style”. Following the passing of Sōke Kenwa Mabuni, different organizations and technical approaches emerged within Shitō-Ryū. Over time, some Kata and elements of the original curriculum underwent modifications, while other groups sought to preserve the traditional teachings.',
    descriptionContinuation: 'World Budō Sosa-Kai remains committed to preserving and transmitting the traditional Kata and training curriculum of Sōke Kenwa Mabuni, drawing upon the teachings and guidance received from Daishi Murata during their meetings in 1989 and 1993. Our purpose is to preserve this technical and historical legacy and pass it faithfully on to future generations as part of our commitment to Budō.',
    topics: ['KarateDō Terminology', 'Bowing Procedure', 'Junbi-Undō', 'Kihon-Dōsa', 'Kata', 'Bunkai-Kumite', 'Kumite', 'Kuro-Obi Chart', 'Ranking Requirements'],
    ranks: ['Jū-Kyū (10) to Kyū-Kyū (9)', 'Kyū-Kyū (9) to Hachi-Kyū (8)', 'Hachi-Kyū (8) to Nana-Kyū (7)', 'Nana-Kyū (7) to Roku-Kyū (6)', 'Roku-Kyū (6) to Go-Kyū (5)', 'Go-Kyū (5) to Yon-Kyū (4)', 'Yon-Kyū (4) to San-Kyū (3)', 'San-Kyū (3) to Ni-Kyū (2)', 'Ni-Kyū (2) to Ik-Kyū (1)', 'Ik-Kyū (1) to Shodan', 'Shodan to Nidan', 'Nidan to Sandan', 'Sandan to Yondan', 'Yondan to Godan'],
  },
  {
    id: 'kobudo',
    name: 'Ryū Kyū Kobudō',
    logo: '/images/logo-kobudo.jpg',
    curriculumTitle: 'Ryū Kyū Kobudō Tora-Ryū Sosa-Kai Curriculum',
    description: 'Ryū Kyū Kobudō developed across the Ryū Kyū Islands, especially Okinawa, through local combat traditions and the use of everyday tools such as the Bō, Sai, Nunchaku, Tonfa, and Kama. The Sosa-Kai curriculum carries forward the knowledge transmitted to Daishi Jorge Sosa Sr. and developed through the organization’s senior masters.',
    topics: ['Ryū Kyū Kobudō Terminology', 'Goshin-Gu Description', 'Bowing Procedure', 'Okinawan Origins', 'Keikogi', 'Ranking Requirements', 'Kata Table', 'Kata', 'Ippon-Kumite'],
    ranks: ['Shoshinsha (8) to Nana-Kyū (7)', 'Nana-Kyū (7) to Roku-Kyū (6)', 'Roku-Kyū (6) to Go-Kyū (5)', 'Go-Kyū (5) to Yon-Kyū (4)', 'Yon-Kyū (4) to San-Kyū (3)', 'San-Kyū (3) to Ni-Kyū (2)', 'Ni-Kyū (2) to Ik-Kyū (1)', 'Ik-Kyū (1) to Shodan', 'Shodan to Nidan', 'Nidan to Sandan', 'Sandan to Yondan', 'Yondan to Godan'],
  },
  {
    id: 'iaido',
    name: 'Iaidō',
    logo: '/images/logo-iaido.jpg',
    curriculumTitle: 'Iaidō Tora-Ryū Sosa-Kai Curriculum',
    description: 'Iaidō is the Japanese art of handling the Katana, emphasizing drawing the sword, precise technique, and returning it to the scabbard. The Tora-Ryū Sosa-Kai curriculum draws upon knowledge transmitted by Masters Kenei Mabuni, Fumio Demura, and Misakazu Konishi and preserves that legacy for future generations.',
    topics: ['Iaidō Terminology', 'Bowing Procedure', 'Iaidō Keikogi', 'Ranking Requirements', 'Kihon-Dōsa', 'Kamae-Waza', 'Kiri-Waza', 'Kumite', 'Kata'],
    ranks: ['Shoshinsha (6) to Go-Kyū (5)', 'Go-Kyū (5) to Yon-Kyū (4)', 'Yon-Kyū (4) to San-Kyū (3)', 'San-Kyū (3) to Ni-Kyū (2)', 'Ni-Kyū (2) to Ik-Kyū (1)', 'Ik-Kyū (1) to Shodan', 'Shodan to Nidan', 'Nidan to Sandan', 'Sandan to Yondan', 'Yondan to Godan'],
  },
  {
    id: 'taijutsu',
    name: 'Taijutsu',
    logo: '/images/logo-taijutsu.png',
    curriculumTitle: 'Tai-Jutsu Godai-Ryū Sosa-Kai Curriculum',
    description: 'Tai-Jutsu Godai-Ryū combines elements of Jūjutsu, Jūdō, and KarateDō as a comprehensive self-defense system. Rooted in the knowledge acquired by Daishi Jorge Sosa Sr., it uses the five elements - Earth, Water, Fire, Wind, and Void - to explore movement, adaptability, and effective defense.',
    topics: ['Tai-Jutsu Terminology', 'Bowing Procedure', 'Kihon-Dōsa', 'Tenshin-Waza', 'Ukemi-Waza', 'Ha-Waza', 'Gyaku-Waza', 'Se-Tsu-Kin-Sen', 'Ranking Requirements'],
    ranks: ['Shoshinsha (8) to Nana-Kyū (7)', 'Nana-Kyū (7) to Roku-Kyū (6)', 'Roku-Kyū (6) to Go-Kyū (5)', 'Go-Kyū (5) to Yon-Kyū (4)', 'Yon-Kyū (4) to San-Kyū (3)', 'San-Kyū (3) to Ni-Kyū (2)', 'Ni-Kyū (2) to Ik-Kyū (1)', 'Ik-Kyū (1) to Shodan', 'Shodan to Nidan', 'Nidan to Sandan', 'Sandan to Yondan', 'Yondan to Godan'],
  },
  {
    id: 'ninpo',
    name: 'Ninpō',
    logo: '/images/logo-ninpo.jpg',
    curriculumTitle: 'Yukibushi Ninpō-Kai Curriculum',
    description: 'Ninpō is the traditional art of the strategic warrior, combining stealth, endurance, perseverance, survival, agile movement, and unconventional tactics. Sosa-Kai follows the Kōga-Ryū tradition and continues the knowledge transmitted through Seiko Fujita, Kenwa Mabuni, Kenei Mabuni, and Daishi Jorge Sosa Sr.',
    topics: ['Ninpō Terminology', 'Bowing Procedure', 'Kuji Go Shin Ho', 'Taiso-Undō', 'Heihos', 'Ninjatō', 'Kamae-Waza', 'Kuro-Obi Chart', 'Ranking Requirements'],
    ranks: ['Karima (Beginner) to Shima Ik-Kai', 'Shima Ik-Kai to Shima Ni-Kai', 'Shima Ni-Kai to Genin Ik-Kai', 'Genin Ik-Kai to Genin Ni-Kai', 'Genin Ni-Kai to Chunin Ik-Kai', 'Chunin Ik-Kai to Chunin Ni-Kai', 'Chunin Ni-Kai to Chunin San-Kai', 'Chunin San-Kai to Yonin Shodan', 'Yonin Shodan to Yonin Nidan', 'Yonin Nidan to Yonin Sandan', 'Yonin Sandan to Yonin Yondan', 'Yonin Yondan to Yonin Godan'],
  },
]

const curriculumTopics = [
  'Sosa-Kai Budō Terminology',
  'Budō Sosa-Kai Principles and Standards',
  'Sosa-Kai Philosophical Mission',
  'Sosa-Kai Way of Life Standards',
]

function topicId(topic) {
  return topic.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

function demoTopicText(topic, discipline) {
  return `Demo text: The ${topic} section for ${discipline} will contain detailed instruction, definitions, standards, and supporting training information. Final approved member content can replace this demonstration text.`
}

const karateMaterials = {
  'kata': {
    description: '',
    resources: [
      { id: 'kata-soul', title: 'Kata: Soul of KarateDō' },
      { id: 'kata-table', title: 'KarateDō Shitō-Ryū Sosa-Kai Kata Table' },
    ],
  },
  'ranking-requirements': {
    description: '',
    resources: [{ id: 'ranking-requirements', title: 'Ranking Requirements 2026' }],
  },
  'karatedo-terminology': {
    description: 'Study the essential Japanese terms used throughout KarateDō training, including commands, directions, etiquette, techniques, body areas, and counting.',
    resources: [
      { id: 'terminology', title: 'KarateDō Terminology - English', meta: '5-page written reference' },
    ],
  },
  'bowing-procedure': {
    description: '',
    resources: [{ id: 'bowing-procedure', title: 'Bowing – Etiquette and Procedure' }],
    videos: [
      { title: 'Greeting Ceremony Reihō 礼法', instructor: 'Hanshi Jorge Jr.', url: 'https://www.youtube-nocookie.com/embed/qfvwey3AdmA' },
    ],
  },
  'junbi-undo': {
    description: 'Follow the two-part Junbi-Undō preparation sequence demonstrated by Hanshi Jorge Jr. These lessons introduce the coordinated warm-up and conditioning practice used before technical KarateDō training.',
    videos: [
      { title: 'Junbi-Undō - First Part', instructor: 'Hanshi Jorge Jr.', url: 'https://www.youtube-nocookie.com/embed/oWixk1aW_0k' },
      { title: 'Junbi-Undō - Second Part', instructor: 'Hanshi Jorge Jr.', url: 'https://www.youtube-nocookie.com/embed/6ppuEOzWkm8' },
    ],
  },
  'kihon-dosa': {
    description: 'Kihon-Dōsa develops the foundational actions, positions, and habits required for safe and correct KarateDō practice. Select a topic below to open its written curriculum.',
    subtopics: [
      { id: 'soji', title: 'Sōji', description: 'Cleaning the Dōjō as a practice of respect, discipline, humility, and spiritual refinement.', meta: '1-page written lesson' },
      { id: 'tachi-kata', title: 'Tachi-Kata', description: 'Basic stances, posture, balance, stability, synchronization, and control.', meta: '8-page illustrated curriculum' },
      { id: 'fundamentals', title: 'Fundamentals', description: 'Core technical foundations that prepare students for progressive KarateDō training.', meta: '4-page written curriculum' },
      { id: 'shoshinsha', title: 'Shoshinsha', description: 'Beginning-level Kihon-Dōsa techniques and structured foundational practice.', meta: '15-page illustrated curriculum' },
      ...['Kyū-Kyū', 'Hachi-Kyū', 'Nana-Kyū', 'Roku-Kyū', 'Go-Kyū', 'Yon-Kyū', 'San-Kyū', 'Ni-Kyū', 'Ik-Kyū'].map((title) => ({ id: topicId(title), title, pending: true })),
    ],
  },
}

const shoshinshaVideos = [
  ['Shoshinsha Program 1', 'xumZJSX0A5o'],
  ['Shoshinsha Program 2', 'sa9-dmj6Bio'],
  ['Shoshinsha Program 3', 'ZalNVWOQhZw'],
  ['Shoshinsha Program 4', 'XWeN3Fg1wr8'],
  ['Shoshinsha Program 5', 'mJAW_NqLZl4'],
  ['Shoshinsha Review 1', 'qAgu67V084g'],
  ['Shoshinsha Review 2', 'Qp_haJk4Wn0'],
  ['Greeting Ceremony Reihō 礼法', 'qfvwey3AdmA'],
  ['Junbi-Undō — First Part', 'oWixk1aW_0k'],
  ['Junbi-Undō — Second Part', '6ppuEOzWkm8'],
].map(([title, id]) => ({ title, instructor: 'Hanshi Jorge Jr.', url: `https://www.youtube-nocookie.com/embed/${id}` }))

function NativeDocument({ document, title }) {
  if (!document?.pages?.length) return null
  return (
    <div className="native-training-document">
      <div className="native-document-heading">
        <span>Website Curriculum</span>
        <h5>{title}</h5>
        <p>Complete written and illustrated content is displayed below. No PDF viewer or download is required.</p>
      </div>
      {document.pages.map((page) => (
        <section className="native-document-page" key={page.number}>
          <div className="native-page-number">Section {page.number}</div>
          {page.chart && <img className="bowing-organization-chart" src={`data:${page.chart.mime};base64,${page.chart.data}`} alt="Chart A: Organization of the Bowing, showing instructor and student positions and facing directions" />}
          <div className="native-page-copy">
            {page.blocks?.map((block, index) => block.type === 'heading'
              ? <h6 key={index}>{block.text}</h6>
              : block.type === 'table'
                ? <div className="curriculum-table-scroll" key={index} tabIndex={0} role="region" aria-label={block.caption}><table className="curriculum-table"><caption>{block.caption}</caption><thead><tr>{block.headers.map((header) => <th scope="col" key={header}>{header}</th>)}</tr></thead><tbody>{block.rows.map((row, r) => <tr key={r}>{row.map((cell, c) => <td key={c}>{cell}</td>)}</tr>)}</tbody></table></div>
              : block.type === 'bullets'
                ? <ul className="curriculum-requirements-list" key={index}>{block.items.map((item, i) => <li key={i}>{item}</li>)}</ul>
              : block.type === 'list'
                ? <ol className="bowing-instructions" key={index}>{block.items.map((item, i) => <li key={i}>{item}</li>)}</ol>
                : <p key={index}>{block.text}</p>)}
            {page.lines.map((line, index) => {
              const isHeading = line.length < 95 && line === line.toUpperCase() && /[A-ZÀ-Ž]/.test(line)
              const isNumbered = /^\d{1,2}[.)]?\s+/.test(line)
              if (isHeading) return <h6 key={`${page.number}-${index}`}>{line}</h6>
              return <p className={isNumbered ? 'native-numbered-line' : ''} key={`${page.number}-${index}`}>{line}</p>
            })}
          </div>
          {page.images?.length > 0 && (
            <div className="native-page-images">
              {page.images.map((image, index) => (
                <img src={`data:${image.mime};base64,${image.data}`} alt={`${title} illustration ${index + 1}`} loading="lazy" key={`${page.number}-${image.name}-${index}`} />
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  )
}

function MaterialButton({ material, active, loading, onClick }) {
  return (
    <button className={`training-material-card ${active ? 'is-active' : ''}`} type="button" onClick={onClick}>
      <span className="training-material-icon" aria-hidden="true">READ</span>
      <span><strong>{material.title}</strong><small>{material.meta} - formatted for this website</small></span>
      <span className="training-material-action">{loading ? 'Loading…' : active ? 'Hide' : 'Read here'}</span>
    </button>
  )
}

function TrainingVideo({ video }) {
  return (
    <article className="training-video-card">
      <div className="training-video-frame">
        <iframe src={video.url} title={video.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
      </div>
      <div className="training-video-copy">
        <span>Official Training Video</span>
        <h5>{video.title}</h5>
        <p>Instructor: {video.instructor}</p>
      </div>
    </article>
  )
}

export default function TrainingProgram() {
  const [session, setSession] = useState({ loading: true, authenticated: false, programs: [] })
  const [credentials, setCredentials] = useState({ username: '', password: '' })
  const [programPasswords, setProgramPasswords] = useState({})
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [activeTabs, setActiveTabs] = useState(() => Object.fromEntries(disciplines.map(({ id, topics }) => [id, topicId(topics[0])])))
  const [activeKihonTopic, setActiveKihonTopic] = useState('soji')
  const [nativeContent, setNativeContent] = useState({})
  const [nativeLoading, setNativeLoading] = useState({})
  const [openMaterial, setOpenMaterial] = useState('')

  useEffect(() => {
    fetch('/api/training/session')
      .then((response) => response.json())
      .then((data) => setSession({ loading: false, ...data }))
      .catch(() => setSession({ loading: false, authenticated: false, programs: [] }))
  }, [])

  async function login(event) {
    event.preventDefault()
    setBusy(true)
    setMessage('')
    try {
      const response = await fetch('/api/training/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Login failed')
      setSession({ loading: false, ...data })
      setCredentials({ username: '', password: '' })
    } catch (error) {
      setMessage(error.message)
    } finally {
      setBusy(false)
    }
  }

  async function unlockProgram(event, program) {
    event.preventDefault()
    setBusy(true)
    setMessage('')
    try {
      const response = await fetch('/api/training/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ program, password: programPasswords[program] || '' }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Access could not be granted')
      setSession((current) => ({ ...current, programs: data.programs }))
      setProgramPasswords((current) => ({ ...current, [program]: '' }))
    } catch (error) {
      setMessage(error.message)
    } finally {
      setBusy(false)
    }
  }

  async function logout() {
    await fetch('/api/training/logout', { method: 'POST' })
    setSession({ loading: false, authenticated: false, programs: [] })
    setMessage('')
  }

  async function loadNativeContent(program, material = '') {
    const key = material ? `${program}:${material}` : `${program}:curriculum`
    if (nativeContent[key] || nativeLoading[key]) return
    setNativeLoading((current) => ({ ...current, [key]: true }))
    try {
      const suffix = material ? `/${material}` : ''
      const response = await fetch(`/api/training/content/${program}${suffix}`)
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Content could not be loaded')
      setNativeContent((current) => ({ ...current, [key]: data }))
    } catch (error) {
      setMessage(error.message)
    } finally {
      setNativeLoading((current) => ({ ...current, [key]: false }))
    }
  }

  useEffect(() => {
    if (!session.programs?.includes('karatedo')) return
    const activeKarateTab = activeTabs.karatedo
    const section = karateMaterials[activeKarateTab]
    section?.resources?.forEach((material) => {
      const key = `karatedo:${material.id}`
      if (!nativeContent[key] && !nativeLoading[key]) {
        loadNativeContent('karatedo', material.id)
      }
    })
  }, [session.programs, activeTabs.karatedo])

  function toggleMaterial(material) {
    const key = `karatedo:${material.id}`
    if (openMaterial === material.id) {
      setOpenMaterial('')
      return
    }
    setOpenMaterial(material.id)
    loadNativeContent('karatedo', material.id)
  }

  if (session.loading) {
    return <section className="training-access-page"><div className="training-loading">Checking member access…</div></section>
  }

  if (!session.authenticated) {
    return (
      <section className="training-access-page">
        <div className="training-login-shell">
          <div className="training-login-header">
            <p className="chart-section-label">AUTHORIZED MEMBERS ONLY</p>
            <h1>SOSA-KAI MEMBERS TRAINING PROGRAM</h1>
            <p>This section contains confidential training materials and technical programs exclusively for authorized World Budō Sosa-Kai members.</p>
          </div>

          <div className="training-brand-panel" aria-hidden="true">
            <img src="/images/red_logo.png" alt="" />
            <div className="training-discipline-logos">
              {disciplines.map((discipline) => <img src={discipline.logo} alt="" key={discipline.id} />)}
            </div>
          </div>

          <form className="training-login-form" onSubmit={login}>
            <h2>Members Access</h2>
            <label htmlFor="member-username">Member ID / Username</label>
            <input id="member-username" autoComplete="username" value={credentials.username} onChange={(event) => setCredentials({ ...credentials, username: event.target.value })} required />
            <label htmlFor="member-password">Password</label>
            <input id="member-password" type="password" autoComplete="current-password" value={credentials.password} onChange={(event) => setCredentials({ ...credentials, password: event.target.value })} required />
            {message && <p className="training-form-message" role="alert">{message}</p>}
            <button type="submit" disabled={busy}>{busy ? 'Checking Access…' : 'Access Training Program'}</button>
          </form>

          <p className="training-access-help">If you are an authorized Sosa-Kai member and do not have your access information, please <Link to="/contact">contact the Sosa-Kai administration</Link>.</p>
        </div>
      </section>
    )
  }

  return (
    <section className="training-curriculum-page">
      <div className="container training-curriculum-container">
        <div className="curriculum-account-bar">
          <span>Signed in as <strong>{session.username}</strong></span>
          <button type="button" onClick={logout}>Sign Out</button>
        </div>

        <header className="curriculum-hero">
          <img src="/images/red_logo.png" alt="World Budō Sosa-Kai emblem" />
          <p className="chart-section-label">DŌJŌ OF KNOWLEDGE</p>
          <h1>SOSA-KAI BUDŌ CURRICULUM</h1>
          <p className="curriculum-welcome">Welcome to the Dōjō of Knowledge, the home of our World Budō Sosa-Kai family.</p>
          <p>True Budō learning goes far beyond a single discipline. This curriculum is dedicated to the study, practice, and understanding of the five Martial Arts that form part of our tradition: KarateDō, Ryū Kyū Kobudō, Iaidō, Taijutsu, and Ninpō.</p>
          <p><strong>Five Arts. One Path. A Life Dedicated to Budō.</strong></p>
        </header>

        <div className="curriculum-topic-grid" aria-label="General curriculum topics">
          {curriculumTopics.map((topic) => <div className="curriculum-topic" key={topic}>{topic}<span>Materials coming soon</span></div>)}
        </div>

        <div className="training-chart-heading">
          <p className="chart-section-label">WORLD BUDŌ SOSA-KAI CHART</p>
          <h2>Martial Arts Training Programs</h2>
          <p>Each discipline is protected separately so members see only the programs they are authorized to practice.</p>
        </div>

        {message && <p className="training-form-message curriculum-message" role="alert">{message}</p>}

        <nav className="training-program-jump-nav" aria-label="Martial arts programs">
          {disciplines.map((discipline) => <a href={`#${discipline.id}`} key={discipline.id}>{discipline.name}</a>)}
        </nav>

        <div className="training-program-pages">
          {disciplines.map((discipline) => {
            const unlocked = session.programs?.includes(discipline.id)
            const activeTab = activeTabs[discipline.id] || topicId(discipline.topics[0])
            const activeTopic = discipline.topics.find((topic) => topicId(topic) === activeTab) || discipline.topics[0]
            const materialSection = discipline.id === 'karatedo' ? karateMaterials[activeTab] : null
            return (
              <article id={discipline.id} className={`training-program-card training-program-page ${unlocked ? 'is-unlocked' : 'is-locked'}`} key={discipline.id}>
                <div className="training-program-title">
                  <img src={discipline.logo} alt="" />
                  <div><span>{unlocked ? 'Access Granted' : 'Protected Program'}</span><h3>{discipline.name}</h3></div>
                </div>

                {unlocked ? (
                  <>
                    <div className="training-program-description">
                      <p className="chart-section-label">DŌJŌ OF KNOWLEDGE</p>
                      <h4>{discipline.curriculumTitle}</h4>
                      {discipline.introHeading && <h5>{discipline.introHeading}</h5>}
                      <p>{discipline.description}</p>
                      {discipline.descriptionContinuation && <p>{discipline.descriptionContinuation}</p>}
                    </div>

                    <div className="training-program-tabs" role="tablist" aria-label={`${discipline.name} information`}>
                      {discipline.topics.map((topic) => {
                        const id = topicId(topic)
                        return (
                          <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === id}
                            className={activeTab === id ? 'is-active' : ''}
                            onClick={() => setActiveTabs((current) => ({ ...current, [discipline.id]: id }))}
                            key={id}
                          >
                            {topic}
                          </button>
                        )
                      })}
                    </div>

                    <div className="training-program-tab-panel" role="tabpanel">
                      <p className="chart-section-label">{discipline.name}</p>
                      <h4>{activeTopic}</h4>
                      {(materialSection?.description ?? demoTopicText(activeTopic, discipline.name)) && (
                        <p>{materialSection?.description ?? demoTopicText(activeTopic, discipline.name)}</p>
                      )}
                      {materialSection?.resources && (
                        <div className="training-material-list native-material-sections">
                          {materialSection.resources.map((material) => {
                            const key = `karatedo:${material.id}`
                            return (
                              <section className="native-material-section" key={material.id}>
                                {nativeLoading[key] && <p className="native-content-status">Preparing {material.title}…</p>}
                                {nativeContent[key] && <NativeDocument document={nativeContent[key]} title={material.title} />}
                              </section>
                            )
                          })}
                        </div>
                      )}
                      {materialSection?.videos && (
                        <div className="training-video-grid">
                          {materialSection.videos.map((video) => <TrainingVideo video={video} key={video.url} />)}
                        </div>
                      )}
                      {materialSection?.subtopics && (
                        <div className="kihon-materials">
                          <div className="kihon-subtopic-tabs" role="tablist" aria-orientation="vertical" aria-label="Kihon-Dōsa curriculum topics">
                            {materialSection.subtopics.map((topic) => (
                              <button type="button" role="tab" id={`kihon-${topic.id}-tab`} aria-controls={`kihon-${topic.id}-panel`} aria-selected={activeKihonTopic === topic.id} className={activeKihonTopic === topic.id ? 'is-active' : ''} onClick={() => setActiveKihonTopic(topic.id)} key={topic.id}>{topic.title}<span aria-hidden="true">›</span></button>
                            ))}
                          </div>
                          {materialSection.subtopics.filter((topic) => topic.id === activeKihonTopic).map((topic) => (
                            <div className="kihon-subtopic-panel" role="tabpanel" id={`kihon-${topic.id}-panel`} aria-labelledby={`kihon-${topic.id}-tab`} key={topic.id}>
                              <h5>{topic.title}</h5>
                              <p>{topic.pending ? 'Training materials for this level will be added soon.' : topic.description}</p>
                              {topic.id === 'soji' ? <iframe className="soji-pdf" src="/api/training/material/karatedo/soji#toolbar=0" title="Sōji — Cleaning the Dōjō, complete document" /> : !topic.pending && <MaterialButton material={topic} active={openMaterial === topic.id} loading={nativeLoading[`karatedo:${topic.id}`]} onClick={() => toggleMaterial(topic)} />}
                              {topic.id === 'shoshinsha' && <div className="training-video-grid">{shoshinshaVideos.map((video) => <TrainingVideo video={video} key={video.url} />)}</div>}
                              {openMaterial === topic.id && nativeLoading[`karatedo:${topic.id}`] && <p className="native-content-status">Preparing the complete lesson…</p>}
                              {openMaterial === topic.id && nativeContent[`karatedo:${topic.id}`] && <NativeDocument document={nativeContent[`karatedo:${topic.id}`]} title={topic.title} />}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                  </>
                ) : (
                  <form className="program-unlock-panel" onSubmit={(event) => unlockProgram(event, discipline.id)}>
                    <h4>Unlock the {discipline.name} curriculum</h4>
                    <p>This curriculum is available only to authorized students of this discipline.</p>
                    <label htmlFor={`${discipline.id}-password`}>{discipline.name} program password</label>
                    <div className="program-password-row">
                      <input id={`${discipline.id}-password`} type="password" autoComplete="off" value={programPasswords[discipline.id] || ''} onChange={(event) => setProgramPasswords({ ...programPasswords, [discipline.id]: event.target.value })} required />
                      <button type="submit" disabled={busy}>Unlock</button>
                    </div>
                  </form>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
