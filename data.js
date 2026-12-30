/* AAI-E-MC2-S03-RES01 · Resources · Transfer to Two Others
   11 open resources, tagged by method skill (not by arena). English only.
   One place to edit: this file feeds both the learner list and the internal log.
   checked = date each link was opened in a desktop test browser, with a phone-sized screen where noted.
   A check on a real phone by a person is still needed before launch. */
window.RES = {
  pc: 'PC 4.1 to 4.5',
  checked: '2026-12-30',
  review: '2027-03-30',
  focus: [
    { k: 'frame', n: 'Frame the task' },
    { k: 'gaps', n: 'Find what you do not know' },
    { k: 'source', n: 'Judge the source' },
    { k: 'carry', n: 'Carry it to new tasks' }
  ],
  items: [
    {
      id: 'R01', focus: ['gaps', 'frame'],
      title: 'Think, Puzzle, Explore',
      provider: 'Project Zero · Harvard Graduate School of Education',
      format: 'Short thinking routine (web page, PDF)', time: 'About 10 minutes', level: 'Easy', data: 'Light: text',
      access: 'Free. No sign-in.', licence: 'CC BY-NC-ND 4.0, stated on the page',
      url: 'https://pz.harvard.edu/resources/think-puzzle-explore',
      why: 'Three questions that show what you think you know, what puzzles you and how you will find out.',
      add: 'A quick way to list your gaps before you ask AI for anything.',
      use: 'Before a new task, such as planning a stock count or a club event, write your three answers. Turn each puzzle into something to check.',
      note: 'Page opened and read at phone width. No sideways scroll. Written for teachers, but the three questions work alone.'
    },
    {
      id: 'R02', focus: ['frame'],
      title: 'Using "How Might We" Questions',
      provider: 'Nielsen Norman Group',
      format: 'Article', time: 'About 8 minutes', level: 'Medium', data: 'Light: text',
      access: 'Free to read. No sign-in.', licence: 'Publisher copyright. Read and link only.',
      url: 'https://www.nngroup.com/articles/how-might-we-questions/',
      why: 'Shows how to turn a vague problem into a clear question that is not too wide and not too narrow.',
      add: 'Helps you say what the task really needs before you jump to an answer.',
      use: 'Take one messy request from home, college or work. Write it as one "How might we" question, then ask who can confirm it.',
      note: 'Page opened and read at phone width. No sideways scroll. About 1,150 words. Written for design teams. Page shows last reviewed August 2026.'
    },
    {
      id: 'R03', focus: ['frame', 'gaps'],
      title: 'Problem Definition',
      provider: 'The Open University · OpenLearn Create',
      format: 'Free short course', time: '2 to 3 hours', level: 'Medium', data: 'Light: text',
      access: 'Free. An account is needed only for the badge and statement.', licence: 'Creative Commons licence mentioned on the page. Type not confirmed.',
      url: 'https://www.open.edu/openlearncreate/course/view.php?id=2213',
      why: 'A step-by-step tool for finding the issues that matter in a problem and writing it so you can act on it.',
      add: 'Goes deeper than the section does on how to define a problem you have never met.',
      use: 'Do the first study session. Then define one new problem from your own week in two lines.',
      note: 'Course page and first content page opened at phone width without signing in. No sideways scroll. The page estimates two to three hours. First published 2017, per a search result.'
    },
    {
      id: 'R04', focus: ['frame'],
      title: 'Problem-Solving (College Success, 7.5)',
      provider: 'OpenStax · Rice University',
      format: 'Open textbook section', time: 'About 12 minutes', level: 'Easy', data: 'Light: text',
      access: 'Free to read. No sign-in.', licence: 'CC BY-NC-SA 4.0, stated on the page',
      url: 'https://openstax.org/books/college-success/pages/7-5-problem-solving',
      why: 'A plain set of steps: name the issue, see other views, list results, check them, choose and explain.',
      add: 'A second way to break a new task into parts, to compare with your own transfer rule.',
      use: 'Lay your transfer rule beside these steps. Note one step you miss and one you do not need.',
      note: 'Page opened at phone width. No sideways scroll. The page gives 12 minutes. A cookie notice shows first.'
    },
    {
      id: 'R05', focus: ['source', 'gaps'],
      title: 'Critical Thinking (College Success, 7.4)',
      provider: 'OpenStax · Rice University',
      format: 'Open textbook section', time: 'About 18 minutes', level: 'Medium', data: 'Light: text',
      access: 'Free to read. No sign-in.', licence: 'CC BY-NC-SA 4.0, stated on the page',
      url: 'https://openstax.org/books/college-success/pages/7-4-critical-thinking',
      why: 'How to question a claim, weigh what you are told and notice what is missing.',
      add: 'Gives practice in asking what a statement rests on, which you need when AI sounds sure.',
      use: 'Pick one claim in an AI answer about any new topic. Ask what would prove it and where that proof is.',
      note: 'Page opened at phone width. No sideways scroll. The page gives 18 minutes. A cookie notice shows first.'
    },
    {
      id: 'R06', focus: ['source'],
      title: 'Web Literacy for Student Fact-Checkers',
      provider: 'Mike Caulfield · Pressbooks',
      format: 'Open book', time: 'Start with "Four Moves": about 10 minutes', level: 'Easy', data: 'Light: text, some images',
      access: 'Free. No sign-in.', licence: 'CC BY 4.0, stated on the page',
      url: 'https://pressbooks.pub/webliteracy/',
      why: 'Four simple moves for checking where a claim or a page really comes from.',
      add: 'Teaches you to leave a page and check what others say about it, before you trust it.',
      use: 'Read "Four Moves". Use them on one source you might act on, such as a forwarded notice about a fee or a date.',
      note: 'Book home and opening page opened at phone width. No sideways scroll. Some later chapters refer to older tools such as old social media checks.'
    },
    {
      id: 'R07', focus: ['source', 'gaps'],
      title: 'Digital skills: succeeding in a digital world',
      provider: 'The Open University · OpenLearn',
      format: 'Free course with video', time: '24 hours in all. Start with finding and using information.', level: 'Easy', data: 'Video: use Wi-Fi if you can',
      access: 'Free. An account is needed only to track progress and get the badge.', licence: 'Not shown on the page. Not confirmed.',
      url: 'https://www.open.edu/openlearn/digital-computing/digital-skills-succeeding-digital-world/content-section-overview',
      why: 'Covers finding information, judging it and staying safe online in study, work and daily life.',
      add: 'Shows how to judge a source in an area you do not know yet.',
      use: 'Open the part on finding information. Apply its questions to one source for a task you have not done before.',
      note: 'Course page opened at phone width. No sideways scroll. A transcript is mentioned for the video. Weekly sections not opened.'
    },
    {
      id: 'R08', focus: ['source'],
      title: 'Philosophy and Critical Thinking',
      provider: 'NPTEL · IIT (ISM) Dhanbad · Prof. Gyan Prakash',
      format: 'Video lectures with transcripts and slides', time: '58 lessons. Try one lecture first.', level: 'Harder', data: 'Heavy: video. Read the transcript if data is low.',
      access: 'Free to watch. Sign-in and a fee may apply for the certificate exam.', licence: 'Not shown on the page. Not confirmed.',
      url: 'https://nptel.ac.in/courses/109105396',
      why: 'An Indian course on reasoning, with Western and Indian viewpoints.',
      add: 'Longer practice for learners who want to test how an argument holds up.',
      use: 'Watch or read one lecture on reasoning. Write one weak argument you have met in study, work or a family decision.',
      note: 'Course page opened at phone width. No sideways scroll. Page offers free auditing and transcripts and slides. Lectures not played, so captions are unchecked.'
    },
    {
      id: 'R09', focus: ['carry'],
      title: 'Connect, Extend, Challenge',
      provider: 'Project Zero · Harvard Graduate School of Education',
      format: 'Short thinking routine (web page, PDF)', time: 'About 10 minutes', level: 'Easy', data: 'Light: text',
      access: 'Free. No sign-in.', licence: 'CC BY-NC-ND 4.0, stated on the page',
      url: 'https://pz.harvard.edu/resources/connect-extend-challenge',
      why: 'Three questions on what links to what you know, what is new and what still puzzles you.',
      add: 'A simple habit for saying what stayed, what changed and what you still need to check.',
      use: 'After any new task, answer the three questions in three lines.',
      note: 'Page opened and read at phone width. No sideways scroll.'
    },
    {
      id: 'R10', focus: ['carry'],
      title: 'Learning how to learn',
      provider: 'The Open University · OpenLearn',
      format: 'Free course', time: '6 hours in all. Take one section at a time.', level: 'Easy', data: 'Light: text',
      access: 'Free. Read without an account. Account for the statement.', licence: 'Not shown on the page. Not confirmed.',
      url: 'https://www.open.edu/openlearn/education-development/learning-how-learn/content-section-overview',
      why: 'Helps you notice how you learn, so you can learn a new area on your own.',
      add: 'Transfer needs you to learn the new parts yourself. This practises that.',
      use: 'Do one activity on your own way of learning. Use it on the next area that is new to you.',
      note: 'Course page and section 2.1 opened at phone width without signing in. No sideways scroll. Page shows updated July 2019.'
    },
    {
      id: 'R11', focus: ['carry', 'gaps'],
      title: 'Transferable skills (Succeed with learning, 3.1)',
      provider: 'The Open University · OpenLearn',
      format: 'Course section with an activity', time: 'About 15 minutes for this section', level: 'Easy', data: 'Light: text',
      access: 'Free. The page invites sign-in, but the section opened without it.', licence: 'Not shown on the page. Not confirmed.',
      url: 'https://www.open.edu/openlearn/mod/oucontent/view.php?id=19234&section=3.1',
      why: 'Skills you build in one part of life that you can use or adapt in another.',
      add: 'Lets you name your own skills and ask what must change when you move them.',
      use: 'List two skills you already use at home or work. For each, write what would change in a new setting.',
      note: 'Section opened at phone width without signing in. No sideways scroll. Time is an estimate.'
    }
  ]
};
