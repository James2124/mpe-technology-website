import { permanentRedirect } from "next/navigation";

/* Design & fabricate now lives on the Services page; old links keep working. */
export default function CustomizePage() {
  permanentRedirect("/services");
}
