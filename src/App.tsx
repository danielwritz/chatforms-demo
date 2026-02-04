import { useMemo, useState } from "react"
import {
  AssistantMessage,
  type AssistantMessage as AssistantMessageType,
  type SelectionValue,
  serializeSelections,
} from "@chatforms/react"
import "./App.css"

const useDemoMessage = (): AssistantMessageType =>
  useMemo(
    () => ({
      role: "assistant",
      content: "Hi! Let’s tailor a quick demo. Choose a track to continue.",
      ui: {
        id: "demo_track",
        type: "single_choice",
        label: "Pick a demo track",
        options: [
          { id: "onboarding", label: "Onboarding" },
          { id: "recommendations", label: "Recommendations" },
          { id: "support", label: "Support" },
        ],
        required: true,
      },
    }),
    []
  )

const App = () => {
  const message = useDemoMessage()
  const [selections, setSelections] = useState<Record<string, SelectionValue>>(
    {}
  )
  const [userInput, setUserInput] = useState("Sounds good—let’s go!")

  const serialized = serializeSelections({
    userInput,
    selections: selections as Record<string, string | string[] | boolean>,
  })

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">@chatforms/react</p>
          <h1>ChatForms React Demo</h1>
          <p className="subtitle">
            A lightweight example showing how to render assistant UI blocks and
            collect structured selections.
          </p>
        </div>
        <div className="badge">v0.0.2</div>
      </header>

      <main className="grid">
        <section className="card">
          <h2>Assistant message</h2>
          <AssistantMessage
            message={message}
            selections={selections}
            onSelectionChange={(id, value) =>
              setSelections((current) => ({ ...current, [id]: value }))
            }
          />
        </section>

        <section className="card">
          <h2>User input</h2>
          <label className="field">
            <span>Free-form reply</span>
            <input
              type="text"
              value={userInput}
              onChange={(event) => setUserInput(event.target.value)}
              placeholder="Add extra context"
            />
          </label>

          <div className="output">
            <div className="output-header">
              <h3>Serialized payload</h3>
              <span className="pill">serializeSelections()</span>
            </div>
            <pre>{JSON.stringify(serialized, null, 2)}</pre>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
