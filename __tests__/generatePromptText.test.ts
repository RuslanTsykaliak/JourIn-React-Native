import { generatePromptText } from '../lib/utils/generatePromptText';
import { JournalEntries, CustomTitles } from '../lib/types';
import { defaultPromptTemplate } from '../lib/promptTemplate';

describe('generatePromptText', () => {
  const defaultEntries: JournalEntries = {
    whatWentWell: "I learned a lot",
    whatILearned: "I learned even more",
    whatWouldDoDifferently: "Nothing",
    nextStep: "Keep learning",
  };

  it('should generate prompt with default titles and no user goal', () => {
    const prompt = generatePromptText(defaultEntries);
    expect(prompt).toContain("What went well today: I learned a lot");
    expect(prompt).toContain("What I learned today: I learned even more");
    expect(prompt).toContain("What I would do differently: Nothing");
    expect(prompt).toContain("My next step: Keep learning");
    expect(prompt).not.toContain("User's Goal");
  });

  it('should generate prompt with custom titles', () => {
    const customTitles: CustomTitles = {
      whatWentWell: "My Wins",
      whatILearned: "New Knowledge",
      whatWouldDoDifferently: "Improvements",
      nextStep: "Next Actions",
    };
    const prompt = generatePromptText(defaultEntries, customTitles);
    expect(prompt).toContain("My Wins: I learned a lot");
    expect(prompt).toContain("New Knowledge: I learned even more");
    expect(prompt).toContain("Improvements: Nothing");
    expect(prompt).toContain("Next Actions: Keep learning");
  });

  it('should include user goal if provided', () => {
    const entriesWithGoal: JournalEntries = {
      ...defaultEntries,
      userGoal: "Become a senior developer",
    };
    const prompt = generatePromptText(entriesWithGoal);
    expect(prompt).toContain("User's Goal for this post: Become a senior developer");
  });

  it('should use provided prompt template', () => {
    const customTemplate = "My custom template: {{whatWentWell}} - {{nextStep}}";
    const prompt = generatePromptText(defaultEntries, undefined, customTemplate);
    expect(prompt).toBe("My custom template: I learned a lot - Keep learning");
  });

  it('should throw error if no journal entries are provided', () => {
    const emptyEntries: JournalEntries = {
      whatWentWell: "",
      whatILearned: "",
      whatWouldDoDifferently: "",
      nextStep: "",
    };
    expect(() => generatePromptText(emptyEntries)).toThrow("Please fill out at least one journal entry to generate a prompt.");
  });
});
