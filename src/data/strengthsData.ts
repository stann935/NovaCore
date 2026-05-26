export interface HiddenStrength {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  iconName: string; // Lucide icon name placeholder
  description: string;
  extendedInsight: string;
  questionsToAsk: string[];
  psychologicalInsight: string;
  exampleScenario: {
    situation: string;
    commonReaction: string;
    uniquelyAwareReaction: string;
  };
  reflectivePrompt: string;
}

export const HIDDEN_STRENGTHS: HiddenStrength[] = [
  {
    id: "self-awareness",
    number: "01",
    title: "Deep Self-Awareness",
    subtitle: "Understanding yourself on a deeper level.",
    iconName: "UserRoundCheck",
    description: "Instead of naturally blending into groups, you tend to observe, question, and reflect. You spend more time exploring your own inner world, asking questions most people completely avoid.",
    extendedInsight: "When you feel different from others, you often spend more time inside your own mind. You replay conversations, study your feelings, and examine your reactions. While this can sometimes feel exhausting, psychology shows that self-reflection is strongly connected to high emotional intelligence and active personal growth.",
    questionsToAsk: [
      "Why do I feel this way?",
      "What do I really want?",
      "Who am I becoming?"
    ],
    psychologicalInsight: "Research indicates that people who spend time understanding themselves are often far better at recognizing patterns in their own emotions and behavior, which accelerates personal growth.",
    exampleScenario: {
      situation: "Someone criticizes your work or approach.",
      commonReaction: "Reacting immediately with anger, defensiveness, or seeking outer validation to prove them wrong.",
      uniquelyAwareReaction: "Pausing deeply and asking: 'Why did that criticism trigger me so much? Is there truth inside it? What can I learn from this encounter?'"
    },
    reflectivePrompt: "Think about the last time you felt a strong emotional reaction. Did you pause and examine the root of that emotion, or did the feeling sweep you away? How does self-reflection manifest in your quiet hours?"
  },
  {
    id: "observant",
    number: "02",
    title: "Highly Observant Mind",
    subtitle: "Noticing the tiny details other people completely miss.",
    iconName: "Eye",
    description: "You instantly pick up on the energetic shift in a room, a micro-expression, or a subtle change in someone’s tone of voice. You read between the lines effortlessly.",
    extendedInsight: "When you do not naturally feel like part of the crowd, you tend to observe the crowd. You watch, listen, and learn. Over time, this shapes an extraordinary social and emotional antenna. While others focus only on what was said, you notice exactly *how* it was said.",
    questionsToAsk: [
      "Is that smile genuine, or is it protecting something?",
      "What is this room's unspoken energy telling me?",
      "What are the true desires hiding beneath their words?"
    ],
    psychologicalInsight: "Psychology suggests that people who have spent years feeling like outsiders develop heightened empathy and social tracking systems out of evolutionary adaptation.",
    exampleScenario: {
      situation: "A close friend or colleague laughs off an issue and says they are 'totally fine.'",
      commonReaction: "Accepting the answer at face value and shifting the conversation back to lighthearted topics.",
      uniquelyAwareReaction: "Noticing the slight hesitation in their voice, the coldness in their eyes, or the sadness behind the joke, and offering quiet, non-judgmental support."
    },
    reflectivePrompt: "Write about a moment when you 'just knew' someone was struggling or pretending to be fine, even though they claimed everything was perfect. How did you know?"
  },
  {
    id: "independence",
    number: "03",
    title: "Natural Independence",
    subtitle: "Relying on self-validation and carving your own rules.",
    iconName: "Compass",
    description: "Because you've experienced the isolation of feeling different, you have quietly forged a powerful independence. You've learned to navigate uncomfortable situations alone.",
    extendedInsight: "Let's be honest: feeling different can be deeply lonely. You've struggled to find people who 'get' you. But this loneliness quietly builds resilience. You learn how to solve problems on your own, sit with uncomfortable feelings, and keep moving forward without requiring a constant stream of outer validation.",
    questionsToAsk: [
      "How can I soothe this feeling myself?",
      "Do I genuinely like this, or am I seeking approval?",
      "Can I stand firm even if no one stands with me?"
    ],
    psychologicalInsight: "Research indicates that individuals accustomed to spending time alone develop a robust internal locus of control and are less susceptible to peer pressure and group conformity.",
    exampleScenario: {
      situation: "An entire peer group moves in a popular, trend-driven, but unfulfilling direction.",
      commonReaction: "Feeling forced to participate to maintain connection, suppressing personal discomfort to blend in.",
      uniquelyAwareReaction: "Silently choosing your own path, finding comfort in your solitude, and focusing on personal growth over outer alignment."
    },
    reflectivePrompt: "How did learning to stand on your own feet shape your ideas of safety? Reflect on a time your independence allowed you to avoid a path that wasn't genuine to who you are."
  },
  {
    id: "perspective",
    number: "04",
    title: "A Unique Perspective",
    subtitle: "Rejecting automatic behaviors and thinking deeply about meaning.",
    iconName: "Sparkles",
    description: "Your mind naturally bypasses the default options of society. You prioritize depth, peace, real connection, and purpose over superficial trends and fitting in.",
    extendedInsight: "When you don't fit into the conventional way of thinking, your brain starts creating its own pathways. You stop following the crowd automatically; you ask better questions and stay curious. Research links unique perspectives directly to creativity, genuine empathy, and visionary thinking.",
    questionsToAsk: [
      "Does this path bring me true, quiet peace?",
      "What is the deeper meaning behind these systems?",
      "How can I bring unique value to a standardized world?"
    ],
    psychologicalInsight: "Divergent thinking and high empathy are frequently found in those who felt out of alignment with peers in adolescence, allowing them to perceive creative solutions others miss.",
    exampleScenario: {
      situation: "Everyone is striving for higher social clout, immediate attention, or material metrics.",
      commonReaction: "Believing that these outcomes are the only measure of a successful life and feeling like a failure for not having them.",
      uniquelyAwareReaction: "Realizing that your soul craves something deeper: genuine connections, creative freedom, inner peace, and personal meaning. Embracing your unique yardstick."
    },
    reflectivePrompt: "If you didn't have to fit into *anyone's* expectations of what a successful life looks like, what would your ideal average day consist of?"
  }
];

export interface QuizQuestion {
  id: string;
  text: string;
  options: {
    strengthId: string;
    text: string;
    icon: string;
  }[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    text: "When you enter a room full of people speaking quietly, where does your mind immediately focus?",
    options: [
      { strengthId: "observant", text: "I instantly register the unexpressed tension, micro-expressions, and shifts in atmosphere.", icon: "Eye" },
      { strengthId: "self-awareness", text: "I wonder how I fit into this space and instantly examine my own physiological reactions.", icon: "UserRoundCheck" },
      { strengthId: "independence", text: "I find a quiet corner, comfortable relying on my own thoughts and feeling zero pressure to mingle.", icon: "Compass" },
      { strengthId: "perspective", text: "I quietly ponder the invisible scripts and social conventions governing why they gather this way.", icon: "Sparkles" }
    ]
  },
  {
    id: "q2",
    text: "How do you typically react when a close friend is unusually quiet, but says 'I'm fine' with a slight laugh?",
    options: [
      { strengthId: "observant", text: "I immediately note the trace of sadness behind their voice and know they are hurting.", icon: "Eye" },
      { strengthId: "self-awareness", text: "I reflect on what they said deeply, questioning if I did anything to provoke their reaction.", icon: "UserRoundCheck" },
      { strengthId: "independence", text: "I give them respectful space, knowing they need to resolve their feelings as I often do.", icon: "Compass" },
      { strengthId: "perspective", text: "I look at the wider human condition—how so many of us hide our vulnerabilities because of societal fear.", icon: "Sparkles" }
    ]
  },
  {
    id: "q3",
    text: "If you spend an entire weekend completely alone, how does it end up affecting you?",
    options: [
      { strengthId: "independence", text: "I feel restored. I am highly comfortable with my own company and solving my own problems.", icon: "Compass" },
      { strengthId: "self-awareness", text: "I travel deep inside myself, mapping my thoughts, examining my goals, and studying my values.", icon: "UserRoundCheck" },
      { strengthId: "perspective", text: "I write, build, create, or process things in ways that feel entirely unbothered by outside trends.", icon: "Sparkles" },
      { strengthId: "observant", text: "I notice the small details of my physical workspace or nature outside my window with pristine depth.", icon: "Eye" }
    ]
  },
  {
    id: "q4",
    text: "When facing a life-altering decision, whose feedback do you rely upon the most?",
    options: [
      { strengthId: "self-awareness", text: "My own carefully analyzed moral patterns. I weigh my feelings until I understand my core motive.", icon: "UserRoundCheck" },
      { strengthId: "independence", text: "My internal compass. I build solutions and move ahead, comfortable standing alone if others disagree.", icon: "Compass" },
      { strengthId: "perspective", text: "A broad, creative scope of options, questioning the default traditional route that others take.", icon: "Sparkles" },
      { strengthId: "observant", text: "An intensive observation of people who took those paths before, carefully reviewing their unspoken regrets.", icon: "Eye" }
    ]
  },
  {
    id: "q5",
    text: "What makes you feel most disconnected or 'different' from the crowds you encounter?",
    options: [
      { strengthId: "perspective", text: "My natural urge to seek deep, quiet meaning and peace rather than chase popular trends, clout, or attention.", icon: "Sparkles" },
      { strengthId: "self-awareness", text: "The sheer depth of my constant inner self-dialogue while others appear to live strictly on auto-pilot.", icon: "UserRoundCheck" },
      { strengthId: "observant", text: "The overwhelming amount of silent social micro-cues and unspoken feelings I experience and capture.", icon: "Eye" },
      { strengthId: "independence", text: "The ease with which I reject group conformity in favor of sitting quietly with my own ideas and direction.", icon: "Compass" }
    ]
  }
];

export interface ReflectionJournalEntry {
  id: string;
  createdAt: string;
  feelingState: string;
  promptSelected: string;
  inputText: string;
  associatedStrengths: string[];
}
