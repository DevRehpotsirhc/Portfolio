import { Toggle } from "../components/ui/Toggle";
import { ThemeToggle } from "../components/ui/ThemeToggle";

export default {
    title: "UI/Toggle",
    component: Toggle,
    parameters: {
        layout: "fullscreen",
        viewport: {
            defaultViewport: "responsive",
        },
    },
};

export const Default = () => (
    <div className="absolute flex size-full items-start gap-2 bg-background-light p-5 dark:bg-background-dark">
        <Toggle value={true} />
        <ThemeToggle />
    </div>
)
