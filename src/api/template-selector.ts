// Template Selector
// Analyzes user prompt and returns relevant templates to include in AI context

export interface TemplateMatch {
  name: string;
  reason: string;
  code: string;
}

export interface Template {
  name: string;
  keywords: string[];
  category: 'animation' | 'layout' | 'pattern';
  description: string;
  code: string;
}

// Animation Templates
const animationTemplates: Template[] = [
  {
    name: 'fade-in',
    keywords: ['fade', 'appear', 'opacity', 'subtle', 'gentle'],
    category: 'animation',
    description: 'Standard opacity fade entrance animation',
    code: `const fadeIn = (frame: number, startFrame: number, duration: number = 15) => {
  return interpolate(
    frame,
    [startFrame, startFrame + duration],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
};`,
  },
  {
    name: 'spring-entrance',
    keywords: ['bounce', 'spring', 'scale', 'pop', 'dramatic', 'entrance'],
    category: 'animation',
    description: 'Bouncy spring-based scale entrance',
    code: `const springEntrance = (frame: number, fps: number, startFrame: number = 0) => {
  const delayedFrame = Math.max(0, frame - startFrame);
  return spring({
    fps,
    frame: delayedFrame,
    config: { damping: 10, stiffness: 100, mass: 1 },
  });
};`,
  },
  {
    name: 'slide-from-left',
    keywords: ['slide', 'left', 'enter', 'move', 'horizontal'],
    category: 'animation',
    description: 'Slide in from left side',
    code: `const slideFromLeft = (frame: number, startFrame: number, distance: number = 200) => {
  return interpolate(
    frame,
    [startFrame, startFrame + 20],
    [-distance, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
};`,
  },
  {
    name: 'slide-from-right',
    keywords: ['slide', 'right', 'enter', 'move', 'horizontal'],
    category: 'animation',
    description: 'Slide in from right side',
    code: `const slideFromRight = (frame: number, startFrame: number, distance: number = 200) => {
  return interpolate(
    frame,
    [startFrame, startFrame + 20],
    [distance, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
};`,
  },
  {
    name: 'slide-from-bottom',
    keywords: ['slide', 'bottom', 'up', 'rise', 'vertical'],
    category: 'animation',
    description: 'Slide in from bottom',
    code: `const slideFromBottom = (frame: number, startFrame: number, distance: number = 100) => {
  return interpolate(
    frame,
    [startFrame, startFrame + 20],
    [distance, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
};`,
  },
  {
    name: 'staggered-list',
    keywords: ['list', 'items', 'sequence', 'multiple', 'steps', 'bullet'],
    category: 'animation',
    description: 'Animate list items one after another with stagger',
    code: `const staggeredItem = (frame: number, itemIndex: number, staggerDelay: number = 10) => {
  const startFrame = itemIndex * staggerDelay;
  const opacity = interpolate(
    frame,
    [startFrame, startFrame + 15],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const translateY = interpolate(
    frame,
    [startFrame, startFrame + 15],
    [30, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  return { opacity, translateY };
};`,
  },
];

// Layout Templates
const layoutTemplates: Template[] = [
  {
    name: 'hero-layout',
    keywords: ['hero', 'center', 'title', 'welcome', 'main', 'splash'],
    category: 'layout',
    description: 'Full-screen centered hero layout with gradient background',
    code: `// Hero Layout: Centered content with animated title and subtitle
<AbsoluteFill style={{
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  justifyContent: 'center',
  alignItems: 'center',
}}>
  <div style={{ transform: \`scale(\${titleScale})\`, textAlign: 'center' }}>
    <h1 style={{ fontSize: 100, color: 'white' }}>{titleText}</h1>
    <p style={{ fontSize: 48, color: 'white', opacity: descriptionOpacity }}>
      {descriptionText}
    </p>
  </div>
</AbsoluteFill>`,
  },
  {
    name: 'split-screen',
    keywords: ['split', 'two', 'comparison', 'side', 'columns', 'comparison'],
    category: 'layout',
    description: 'Two-column split screen layout',
    code: `// Split Screen: Two columns side by side
<div style={{ display: 'flex', flexDirection: 'row', height: '100%' }}>
  <div style={{ flex: 1, backgroundColor: '#667eea' }}>
    {/* Left content */}
  </div>
  <div style={{ flex: 1, backgroundColor: '#764ba2' }}>
    {/* Right content */}
  </div>
</div>`,
  },
  {
    name: 'educational-diagram',
    keywords: ['diagram', 'educational', 'boxes', 'flow', 'chart', 'process', 'aba', 'concept'],
    category: 'layout',
    description: 'Connected boxes for educational content with arrows',
    code: `// Educational Diagram: Connected boxes with arrows
<div style={{
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '40px',
}}>
  <Sequence from={0}>
    <Box label="Step 1" color="#3b82f6" />
  </Sequence>
  <Sequence from={20}>
    <Arrow />
  </Sequence>
  <Sequence from={40}>
    <Box label="Step 2" color="#8b5cf6" />
  </Sequence>
</div>`,
  },
];

// Pattern Templates
const patternTemplates: Template[] = [
  {
    name: 'continuous-float',
    keywords: ['float', 'hover', 'continuous', 'loop', 'breathing', 'pulse'],
    category: 'pattern',
    description: 'Continuous floating/hovering animation',
    code: `// Continuous float effect
const floatY = Math.sin(frame * 0.05) * 10;
<div style={{ transform: \`translateY(\${floatY}px)\` }}>Content</div>`,
  },
  {
    name: 'pulse-scale',
    keywords: ['pulse', 'beat', 'heartbeat', 'throb', 'attention'],
    category: 'pattern',
    description: 'Pulsing scale effect for attention',
    code: `// Pulsing scale effect
const pulse = 1 + Math.sin(frame * 0.1) * 0.05;
<div style={{ transform: \`scale(\${pulse})\` }}>Content</div>`,
  },
  {
    name: 'gradient-shift',
    keywords: ['gradient', 'shift', 'color', 'animated', 'background'],
    category: 'pattern',
    description: 'Animated gradient background shift',
    code: `// Animated gradient
const gradientPosition = interpolate(frame, [0, 150], [0, 100]);
<div style={{
  background: \`linear-gradient(\${gradientPosition}deg, #667eea, #764ba2)\`
}} />`,
  },
];

const allTemplates = [...animationTemplates, ...layoutTemplates, ...patternTemplates];

export function selectTemplatesForPrompt(prompt: string): TemplateMatch[] {
  const promptLower = prompt.toLowerCase();
  const matches: TemplateMatch[] = [];
  const matchedNames = new Set<string>();

  // Score each template based on keyword matches
  const scoredTemplates = allTemplates.map(template => {
    const score = template.keywords.reduce((acc, keyword) => {
      if (promptLower.includes(keyword.toLowerCase())) {
        return acc + 1;
      }
      return acc;
    }, 0);
    return { template, score };
  });

  // Sort by score and take top matches
  scoredTemplates
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4) // Limit to top 4 matches
    .forEach(({ template, score }) => {
      if (!matchedNames.has(template.name)) {
        matchedNames.add(template.name);
        matches.push({
          name: template.name,
          reason: `Matched ${score} keyword(s): ${template.keywords.filter(k => 
            promptLower.includes(k.toLowerCase())).join(', ')}`,
          code: template.code,
        });
      }
    });

  // Always include at least one animation and one layout if nothing matched
  if (matches.length === 0) {
    matches.push({
      name: 'fade-in',
      reason: 'Default animation for smooth entrances',
      code: animationTemplates[0].code,
    });
    matches.push({
      name: 'hero-layout',
      reason: 'Default layout for centered content',
      code: layoutTemplates[0].code,
    });
  }

  return matches;
}

export function buildEnhancedPrompt(
  userDescription: string,
  templates: TemplateMatch[]
): string {
  const templateSection = templates.length > 0
    ? `
## 📋 REFERENCE TEMPLATES - USE THESE PATTERNS:

Based on your request, here are relevant animation patterns to incorporate:

${templates.map((t, i) => `
### ${i + 1}. ${t.name}
**Why:** ${t.reason}

\`\`\`typescript
${t.code}
\`\`\`
`).join('\n')}

**IMPORTANT:** Adapt these patterns to fit your specific design. Don't copy-paste blindly - customize colors, timing, and values to match the requested aesthetic.
`
    : '';

  return `${userDescription}${templateSection}`;
}

export { allTemplates, animationTemplates, layoutTemplates, patternTemplates };