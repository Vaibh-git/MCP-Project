class LocalAgent {
    messages = [];
    constructor(systemPrompt) {
        this.messages.push({ role: "system", content: systemPrompt });
    }
    addUserMessage(content) {
        this.messages.push({ role: "user", content });
    }
    addAssistantMessage(content) {
        this.messages.push({ role: "assistant", content });
    }
    getConversation() {
        return [...this.messages];
    }
}
function demoAgent() {
    const agent = new LocalAgent("You are a local MCP-enabled agent. Use MCP tools when available.");
    agent.addUserMessage("Please add 12 and 30 using the MCP tool.");
    agent.addAssistantMessage("I would call tool 'sum_numbers' with { a: 12, b: 30 } and return 42.");
    console.log(JSON.stringify(agent.getConversation(), null, 2));
}
demoAgent();
export {};
