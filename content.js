/* AI Safety Quest: settings and course content.
   HR or IT can edit the words in this file without touching the rest of the course. */

window.CONFIG = {
  courseTitle: 'AI Safety Quest: Safe AI Use and Data Security',
  org: 'Centre for Population Health Initiatives (CPHI) Nigeria',
  passMark: 7,        // out of 10 on the final quiz
  championMark: 9,    // 9 or 10 earns "AI Safety Champion"
  sheetUrl: 'https://script.google.com/macros/s/AKfycbykjRaSFlQix9d1onuy7qDigdRYe35ZJuwuYOKbEMvXtUE4q3AXuNAHBdn20gQWh7cZ/exec',       // the Google Sheet web app address (ends in /exec)
  departments: ['HR & Admin', 'Clinic', 'Lab', 'Programs', 'IT', 'Finance & Procurement', 'Other'],
  states: ['Lagos', 'Rivers']
};

window.TOPICS = {
  light: 'What is safe to type',
  mask: 'Hiding who a person is',
  check: 'Checking AI answers',
  lock: 'Accounts and passwords',
  fair: 'Honesty and speaking up'
};

/* Answer sets used by the level games */
const LIGHTS = ['Green: go ahead', 'Amber: ask first', 'Red: never'];
const CHECK = ['Must check first', 'Fine as it is'];
const TF = ['True', 'False'];

window.LEVELS = [
  {
    n: 1, topic: 'light', color: 'orange',
    title: 'The Traffic Light',
    sub: 'Stop and check the colour before you type.',
    motto: 'Check the colour before you type.',
    lessons: [
      { h: 'What is an AI helper?',
        say: 'AI helpers like ChatGPT, Claude, Gemini and Copilot are like a very fast helper who has read millions of books. You type a question, and it types back an answer. It can sound sure and still be wrong. And what you type leaves your computer and goes to a company far away.',
        html: `<p>AI helpers like <b>ChatGPT, Claude, Gemini and Copilot</b> are like a very fast helper who has read millions of books. You type a question. It types back an answer.</p>
          <ul class="points">
            <li><b>It can sound sure and still be wrong.</b></li>
            <li><b>What you type leaves your computer.</b> It goes to a company far away. It is not a locked cabinet.</li>
          </ul>` },
      { h: 'Green, amber, red',
        say: 'Green means go ahead: public facts, general questions, drafting a poster or plan with no names. Amber means slow down and ask: internal reports, budgets, donor proposals and numbers not yet published. Red means never: client names, phone numbers, HIV status, test results, anything from IRIS EMR, staff files, passwords and bank details.',
        html: `<div class="lights">
            <div class="light go"><span class="lamp"></span><div><h3>Green: go ahead</h3><p>Public facts. General questions. A poster, letter or plan with no names. Learning a new skill.</p></div></div>
            <div class="light ask"><span class="lamp"></span><div><h3>Amber: slow down and ask</h3><p>Internal reports, budgets, donor proposals, partner names, numbers not yet published. Remove details first and ask your supervisor.</p></div></div>
            <div class="light never"><span class="lamp"></span><div><h3>Red: never type or upload</h3><p>Client names, phone numbers, addresses, client IDs. HIV status and test results. Anything from IRIS EMR. Staff HR files, passwords, bank details.</p></div></div>
          </div>` },
      { h: 'Why so careful at CPHI?',
        say: 'Many of the people we serve face stigma. One leaked name or test result can cost someone their job, home or safety. Protecting their data is part of caring for them. Nigeria’s Data Protection Act 2023 also says we must protect personal data.',
        html: `<p>Many of the people we serve face stigma. <b>One leaked name or test result can cost someone their job, home or safety.</b></p>
          <p>Protecting their data is part of caring for them.</p>
          <p class="note">Nigeria’s <b>Data Protection Act 2023</b> also says organisations must protect personal data.</p>` }
    ],
    game: { name: 'Sort it', intro: 'What colour is each one? Tap green, amber or red.', kind: 'light', items: [
      { id: 'L1a', q: '“Write a World AIDS Day poster message.”', set: LIGHTS, a: 0, why: 'Public, with no names. Green.' },
      { id: 'L1b', q: 'A screenshot of a client’s file from IRIS EMR.', set: LIGHTS, a: 2, why: 'Client records are red. Never upload them.' },
      { id: 'L1c', q: '“Check the grammar of our draft donor report.”', set: LIGHTS, a: 1, why: 'An internal draft is amber. Remove details and ask first.' },
      { id: 'L1d', q: 'A list of PrEP clients with their phone numbers.', set: LIGHTS, a: 2, why: 'Names and numbers of clients are red.' },
      { id: 'L1e', q: '“Explain what a logframe is, simply.”', set: LIGHTS, a: 0, why: 'A general learning question. Green.' },
      { id: 'L1f', q: 'Your email password, so AI can “sort your inbox”.', set: LIGHTS, a: 2, why: 'Passwords are red. Never share them.' },
      { id: 'L1g', q: 'Last quarter’s testing numbers, not yet published.', set: LIGHTS, a: 1, why: 'Unpublished programme numbers are amber. Ask first.' },
      { id: 'L1h', q: '“Give me 5 ideas for a staff team-building day.”', set: LIGHTS, a: 0, why: 'General ideas. Green.' }
    ] }
  },
  {
    n: 2, topic: 'mask', color: 'blue',
    title: 'The Mask Trick',
    sub: 'Hide who a person is before AI sees the words.',
    motto: 'Hide the person. Keep the question.',
    lessons: [
      { h: 'Before and after',
        say: 'Not safe: Write a reminder to Mrs Ada Okafor, phone number included, who is HIV positive and missed her refill at Yaba. Safe: Write a short, kind reminder for a client who missed a medicine pick-up. Then you add the personal details back yourself, outside the AI tool.',
        html: `<div class="pair">
            <div class="say bad"><h3>Not safe</h3><p>“Write a reminder to Mrs Ada Okafor, 0803 000 0000, who is HIV positive and missed her refill at Yaba CHC.”</p></div>
            <div class="say good"><h3>Safe</h3><p>“Write a short, kind reminder for a client who missed a medicine pick-up. Keep it private: do not mention the illness.”</p></div>
          </div>
          <p>Then add the personal details back yourself, <b>outside</b> the AI tool.</p>` },
      { h: 'Put on the mask in 4 steps',
        say: 'One. Names: change them to a client, a staff member, a partner. Two. Numbers: remove phone, ID, account and file numbers. Three. Places: remove addresses or anything that points to one person. Four. Health details: remove status, results and diagnoses.',
        html: `<ol class="steps">
            <li><b>Names.</b> Change to “a client”, “a staff member”, “a partner”.</li>
            <li><b>Numbers.</b> Remove phone, ID, account and file numbers.</li>
            <li><b>Places.</b> Remove addresses or anything that points to one person.</li>
            <li><b>Health details.</b> Remove status, results and diagnoses.</li>
          </ol>` }
    ],
    game: { name: 'Mask it', intro: 'Cover every part that shows who the person is.', kind: 'mix', items: [
      { id: 'L2a', type: 'mask', q: 'Tap the parts to cover with tape before AI sees this.',
        parts: [['Write a kind reminder to', 0], ['Mrs Ada Okafor', 1], ['on', 0], ['0803 000 0000', 1], ['who lives at', 0], ['12 Bonny Street', 1], ['and', 0], ['is HIV positive', 1], ['to come for her medicine.', 0]],
        why: 'Cover the name, the phone number, the address and the health detail. AI can still write a kind reminder without them.' },
      { id: 'L2b', type: 'mask', q: 'Now a staff matter. Tap the parts to cover.',
        parts: [['Help me write a warning letter for', 0], ['Chidi Nwosu', 1], ['staff number 0457', 1], ['in the', 0], ['Port Harcourt lab', 1], ['who earns', 0], ['₦250,000 a month', 1], ['and was late five times.', 0]],
        why: 'Cover the name, the staff number, the place and the salary. “Was late five times” is all AI needs to draft the letter.' },
      { id: 'L2c', q: 'Which one is safe to send to AI?', set: ['“Write a thank-you note to a partner clinic doctor for referring clients to us.”', '“Write a thank-you note to Dr Bola Ajayi of Hope Clinic, Mushin, for the 40 clients she referred.”'], a: 0, shuffle: true, why: 'The safe one names no person, no clinic and no numbers. Add those yourself afterwards.' },
      { id: 'L2d', q: 'A colleague says: “I only typed the client’s initials, age and street. That is safe.” Is that right?', set: ['No. Together they can still point to one person.', 'Yes. Initials are always safe.'], a: 0, shuffle: true, why: 'Small clues add up. Initials, age and street together can identify one person.' }
    ] }
  },
  {
    n: 3, topic: 'check', color: 'green',
    title: 'Check the Answer',
    sub: 'AI can make things up and still sound sure.',
    motto: 'AI drafts. I check.',
    lessons: [
      { h: 'AI can invent things',
        say: 'AI tools sometimes write numbers, names, dates, studies or quotes that do not exist. They do not warn you. They sound just as confident when they are wrong. Treat every AI answer like a draft from a new intern: useful, but you must check it.',
        html: `<p>AI tools sometimes write numbers, names, dates, studies or quotes that <b>do not exist</b>. They do not warn you. They sound just as sure when they are wrong.</p>
          <p class="note">Treat every AI answer like a draft from a new intern: useful, but <b>you must check it</b>.</p>` },
      { h: 'Three checks',
        say: 'One. Check facts: numbers, dates, names, laws and quotes. Compare them with the real source. Two. Check health advice: never send AI health or medicine advice to a client. A clinician must decide. Three. You own it: whatever you send, sign or submit is your work. Read every word before it goes out.',
        html: `<ol class="steps">
            <li><b>Check facts.</b> Numbers, dates, names, laws and quotes. Compare them with the real source.</li>
            <li><b>Check health advice.</b> Never send AI health or medicine advice to a client. A clinician must decide.</li>
            <li><b>You own it.</b> Whatever you send, sign or submit is your work. Read every word first.</li>
          </ol>` }
    ],
    game: { name: 'Spot the trap', intro: 'AI wrote these lines for a report. Check it, or fine as it is?', kind: 'bin', items: [
      { id: 'L3a', q: '“CPHI tested 31,250 people last year.”', set: CHECK, a: 0, why: 'A number. Check it against our real records.' },
      { id: 'L3b', q: '“Thank you for your continued support.”', set: CHECK, a: 1, why: 'A plain thank-you with no facts in it. Fine as written.' },
      { id: 'L3c', q: '“A 2025 study by Dr Okon proved our model works.”', set: CHECK, a: 0, why: 'AI can invent studies and names. Find the real study first.' },
      { id: 'L3d', q: '“Our clinic opens every Saturday.”', set: CHECK, a: 0, why: 'Opening times can be wrong. Check before you send.' },
      { id: 'L3e', q: '“Take two tablets of this medicine every morning.”', set: CHECK, a: 0, why: 'Health advice. A clinician must decide, never AI.' }
    ] }
  },
  {
    n: 4, topic: 'lock', color: 'navy',
    title: 'Lock Your Doors',
    sub: 'Keep your accounts locked like a good gate.',
    motto: 'My login is mine alone.',
    lessons: [
      { h: 'Your account and your files',
        say: 'Use CPHI-approved work tools and your work email for work tasks. Use a long passphrase and turn on 2-step verification. Never share your login. Log out on shared computers. Do not upload files from IRIS EMR, client registers or HR folders. Do not connect AI to Google Drive or email unless IT has approved it. Not sure which tools are approved? Ask the IT team before you use one.',
        html: `<ul class="points">
            <li>Use <b>CPHI-approved work tools</b> and your work email for work tasks.</li>
            <li>Use a <b>long passphrase</b> and turn on <b>2-step verification</b>.</li>
            <li><b>Never share</b> your login. <b>Log out</b> on shared computers.</li>
            <li>Do not upload files from <b>IRIS EMR</b>, client registers or HR folders.</li>
            <li>Do not connect AI to Google Drive or email <b>unless IT has approved it</b>.</li>
          </ul>
          <p class="note">Not sure which tools are approved? <b>Ask the IT team</b> before you use one.</p>` },
      { h: 'Watch for tricks',
        say: 'Watch for fake AI websites and apps that copy famous names. Messages asking you to log in again through a link. Free browser add-ons that read your screen. When in doubt, do not click. Ask the IT team.',
        html: `<ul class="points">
            <li>Fake AI websites and apps that copy famous names.</li>
            <li>Messages asking you to “log in again” through a link.</li>
            <li>Free browser add-ons that read your screen.</li>
          </ul>
          <p class="note">When in doubt, <b>do not click</b>. Ask the IT team.</p>` }
    ],
    game: { name: 'True or false', intro: 'Is each sentence true or false?', kind: 'bin', items: [
      { id: 'L4a', q: 'It is fine to share my login with my team lead.', set: TF, a: 1, why: 'Never share logins, even with a supervisor.' },
      { id: 'L4b', q: '2-step verification makes my account safer.', set: TF, a: 0, why: 'Yes. A second check stops most break-ins.' },
      { id: 'L4c', q: 'A new AI add-on from an unknown site is safe if it is free.', set: TF, a: 1, why: 'Free add-ons can read your screen. Ask IT first.' },
      { id: 'L4d', q: 'I should log out of AI tools on shared office computers.', set: TF, a: 0, why: 'Yes. The next person could read your chats.' },
      { id: 'L4e', q: 'I can connect an AI tool to our Google Drive if it saves time.', set: TF, a: 1, why: 'Only connect tools that IT has approved.' },
      { id: 'L4f', q: 'A message says “Your AI account closes today. Click here to log in.” I should click quickly.', set: TF, a: 1, why: 'That is a common trick. Do not click. Ask IT.' }
    ] }
  },
  {
    n: 5, topic: 'fair', color: 'sky',
    title: 'Be Honest and Fair',
    sub: 'Tell the truth, be fair, and speak up early.',
    motto: 'People decide. I speak up early.',
    lessons: [
      { h: 'Open, fair, and people decide',
        say: 'Be open: tell your supervisor when AI helped with important work. Be fair: AI can repeat unfair ideas about people. Remove words that stigmatise clients, genders or communities. People decide: AI never decides about a client’s care, a staff member’s job or a payment. A person does. And respect other people’s work: do not ask AI to copy it, and do not make pictures or voices of real people without consent.',
        html: `<ul class="points">
            <li><b>Be open.</b> Tell your supervisor when AI helped with important work.</li>
            <li><b>Be fair.</b> AI can repeat unfair ideas. Remove words that stigmatise clients, genders or communities.</li>
            <li><b>People decide.</b> AI never decides about a client’s care, a staff member’s job or a payment. A person does.</li>
            <li><b>Respect others’ work.</b> Do not ask AI to copy it. Do not make pictures or voices of real people without consent.</li>
          </ul>` },
      { h: 'Oops! What if I made a mistake?',
        say: 'One. Stop typing or uploading. Two. Tell the IT team and your supervisor the same day. Three. Write down what was shared, where and when. Telling early is brave. It helps us protect people. You will not be blamed for speaking up.',
        html: `<ol class="steps">
            <li><b>Stop.</b> Stop typing or uploading.</li>
            <li><b>Tell.</b> Tell the IT team and your supervisor the same day.</li>
            <li><b>Write down</b> what was shared, where and when.</li>
          </ol>
          <p class="note"><b>Telling early is brave.</b> It helps us protect people. You will not be blamed for speaking up.</p>` }
    ],
    game: { name: 'What would you do?', intro: 'Pick the best thing to do.', kind: 'mcq', items: [
      { id: 'L5a', q: 'You pasted a client’s phone number into an AI tool by mistake.', set: ['Stop, then tell IT and your supervisor today', 'Close the tab and forget it', 'Wait to see if anything happens'], a: 0, shuffle: true, why: 'Stop and tell the same day, so the team can act quickly.' },
      { id: 'L5b', q: 'An AI tool suggests which clients should get follow-up first.', set: ['A person decides, using AI only as a helper', 'Use the list exactly as it is', 'Let the AI decide next time too'], a: 0, shuffle: true, why: 'People decide about client care, never the AI.' },
      { id: 'L5c', q: 'AI drafted most of your donor report.', set: ['Tell your supervisor AI helped, and check every fact', 'Say nothing and submit it', 'Fix the spelling only'], a: 0, shuffle: true, why: 'Be open, and check every fact before it goes out.' },
      { id: 'L5d', q: 'AI writes a sentence that describes a group of clients with a rude, shaming word.', set: ['Remove it and use respectful words', 'Leave it. AI knows best', 'Send it, but add “sorry”'], a: 0, shuffle: true, why: 'AI can repeat unfair ideas. You make the words fair.' }
    ] }
  }
];

/* Five quick questions before the course starts. No marks, no feedback: this shows HR what staff knew already. */
window.WARMUP = [
  { id: 'W1', topic: 'light', q: 'Is it okay to type a client’s name into an AI tool like ChatGPT?', set: ['No, never', 'Yes, if it is for work', 'Yes, if I delete the chat after'], a: 0 },
  { id: 'W2', topic: 'mask', q: 'You want AI to help with a message about a client. What do you do first?', set: ['Remove anything that shows who the person is', 'Use only the client’s initials', 'Add all the client’s details so the answer is right'], a: 0 },
  { id: 'W3', topic: 'check', q: 'AI gives you a number for your report. It sounds very sure. What do you do?', set: ['Check it against the real records', 'Use it. AI is usually right', 'Ask the AI if it is sure'], a: 0 },
  { id: 'W4', topic: 'lock', q: 'Your team lead asks for your AI login to finish a task quickly. You…', set: ['Say no, kindly. Logins are never shared', 'Share it. They are your boss', 'Share it, then change the password later'], a: 0 },
  { id: 'W5', topic: 'fair', q: 'You pasted a client’s phone number into AI by mistake. What do you do first?', set: ['Stop, and tell IT and your supervisor the same day', 'Delete the chat and tell nobody', 'Wait and see if anything goes wrong'], a: 0 }
];

/* Final quiz bank. Each quiz picks 2 questions per topic (10 in all). The first answer listed is the right one; the course shuffles them. */
window.QUIZ = [
  { id: 'QL1', topic: 'light', q: 'Which of these is RED: never type it into AI?', set: ['A client’s viral load result', 'A poster idea for World AIDS Day', 'A grammar check of a public flyer'], why: 'Test results are private health data. Red.' },
  { id: 'QL2', topic: 'light', q: 'You want AI to tidy a draft internal budget. What colour is that?', set: ['Amber: remove details and ask first', 'Green: go ahead', 'Red: never'], why: 'Internal documents are amber. Slow down and ask.' },
  { id: 'QL3', topic: 'light', q: 'Which of these is GREEN: fine to ask AI?', set: ['“Explain what a logframe is, simply.”', '“Here is our client register. Find the mistakes.”', '“This is my password. Keep it safe for me.”'], why: 'A general learning question is green.' },
  { id: 'QL4', topic: 'light', q: 'The golden rule: do not type into AI what you would not…', set: ['Shout in a busy market', 'Write in a notebook', 'Say to your supervisor'], why: 'If you would not shout it in a busy market, do not type it into AI.' },
  { id: 'QM1', topic: 'mask', q: 'The Mask Trick means…', set: ['Hiding who a person is before AI sees the words', 'Using a fake name to open an AI account', 'Wearing a face mask in the clinic'], why: 'Remove names, numbers, places and health details.' },
  { id: 'QM2', topic: 'mask', q: 'Which request is masked properly?', set: ['“Write a reminder for a client who missed a medicine pick-up.”', '“Write a reminder for Mrs A. Okafor of Yaba who missed her HIV medicine.”', '“Write a reminder for client PH-2231 who missed a pick-up.”'], why: 'The safe one has no name, no place, no ID and no health detail.' },
  { id: 'QM3', topic: 'mask', q: 'AI has written a masked letter. Where do you add the person’s real name?', set: ['Yourself, outside the AI tool', 'Back in the AI chat, so it can finish', 'You ask AI to guess it'], why: 'Real details go back in by your own hand, outside AI.' },
  { id: 'QM4', topic: 'mask', q: 'Which of these must you remove before using AI?', set: ['Phone numbers and ID numbers', 'The word “please”', 'The date of World AIDS Day'], why: 'Numbers that point to one person must come out.' },
  { id: 'QC1', topic: 'check', q: 'AI gives you a number for a report. It sounds very sure. You…', set: ['Check it against the real source', 'Use it straight away', 'Round it up to be safe'], why: 'AI can invent numbers. Always check.' },
  { id: 'QC2', topic: 'check', q: 'AI writes health advice for a client. You…', set: ['Ask a clinician. A person must decide', 'Send it. AI has read many medical books', 'Post it on the notice board'], why: 'A clinician must decide, never AI.' },
  { id: 'QC3', topic: 'check', q: 'AI mentions “a 2025 study by Dr Okon”. What should you remember?', set: ['The study might not exist. AI can invent things', 'AI never makes up studies', 'If it has a name and a year, it is real'], why: 'AI can invent studies, names and quotes.' },
  { id: 'QC4', topic: 'check', q: 'Who is responsible for a report that AI helped to write?', set: ['You. Whatever you send is your work', 'The AI company', 'Nobody'], why: 'You own what you send. Read every word first.' },
  { id: 'QK1', topic: 'lock', q: 'A colleague asks for your AI login. You…', set: ['Say no, kindly', 'Share it to be helpful', 'Write it on a sticky note for them'], why: 'Logins are never shared.' },
  { id: 'QK2', topic: 'lock', q: 'Which account should you use for work tasks?', set: ['A CPHI-approved work account', 'My personal account', 'A friend’s paid account'], why: 'Use CPHI-approved work tools.' },
  { id: 'QK3', topic: 'lock', q: 'You finish using AI on a shared office computer. You…', set: ['Log out', 'Just close the window', 'Leave it open for the next person'], why: 'Log out, or the next person can read your chats.' },
  { id: 'QK4', topic: 'lock', q: 'A free AI add-on from an unknown website wants to “read your screen”. You…', set: ['Do not install it. Ask IT first', 'Install it. Free is good', 'Install it on the office computer only'], why: 'Unknown add-ons can read everything on your screen.' },
  { id: 'QF1', topic: 'fair', q: 'Who decides about a client’s care?', set: ['A clinician', 'The AI', 'Whoever is free'], why: 'People decide about care.' },
  { id: 'QF2', topic: 'fair', q: 'You pasted client data into AI by mistake. First step?', set: ['Stop, then tell IT and your supervisor the same day', 'Hide it and hope', 'Wait a week to see'], why: 'Stop and tell the same day.' },
  { id: 'QF3', topic: 'fair', q: 'AI helped you write most of an important report. You…', set: ['Tell your supervisor AI helped', 'Keep it secret', 'Say a colleague wrote it'], why: 'Be open about AI help.' },
  { id: 'QF4', topic: 'fair', q: 'A colleague made an AI mistake and reported it straight away. That is…', set: ['Brave and helpful. It protects people', 'Embarrassing. They should have kept quiet', 'A reason to punish them'], why: 'Telling early is brave. Nobody is blamed for speaking up.' }
];

window.PLEDGE = [
  'I will check the colour before I type anything into AI.',
  'I will never type client or staff details into AI.',
  'I will check AI answers before I use them.',
  'I will keep my login to myself.',
  'If I make a mistake, I will tell IT and my supervisor the same day.'
];
