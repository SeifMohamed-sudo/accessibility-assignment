import { useState } from "react";
import { Modal } from "./playground/Modal";
import { Tabs } from "./playground/Tabs";
import { Disclosure } from "./playground/Disclosure";

function App() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main>
      <h1>Accessibility Playground</h1>

      <button
        type="button"
        onClick={() => setModalOpen(true)}
      >
        Open modal
      </button>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Example Modal"
      >
        <p>
          This is an accessible modal dialog built from scratch.
        </p>

        <label>
          Your name:
          <input type="text" />
        </label>
      </Modal>

      <hr />

      <Tabs
        tabs={[
          {
            id: "overview",
            label: "Overview",
            content: (
              <div>
                <h3>Overview</h3>
                <p>
                  This is the overview tab.
                </p>
              </div>
            ),
          },
          {
            id: "details",
            label: "Details",
            content: (
              <div>
                <h3>Details</h3>
                <p>
                  This is the details tab.
                </p>
              </div>
            ),
          },
          {
            id: "settings",
            label: "Settings",
            content: (
              <div>
                <h3>Settings</h3>
                <p>
                  This is the settings tab.
                </p>
              </div>
            ),
          },
        ]}
      />
      <hr />

<Disclosure title="What is accessibility?">
  <p>
    Accessibility means making websites and applications
    usable by as many people as possible, including people
    who use keyboards or assistive technologies.
  </p>
</Disclosure>

<Disclosure title="Keyboard interaction">
  <p>
    Interactive components should be usable without a mouse.
  </p>
</Disclosure>

<Disclosure title="ARIA">
  <p>
    ARIA provides additional information to assistive
    technologies when native HTML is not enough.
  </p>
</Disclosure>
    </main>
  );
}

export default App;