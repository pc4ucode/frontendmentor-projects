import { ApplicationRef } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { appConfig } from "./app/app.config";
import { AppComponent } from "./app/app.component";

interface SingleSpaProps {
  domElement?: HTMLElement;
  domElementGetter?: () => HTMLElement;
}

let applicationRef: ApplicationRef | undefined;
let shellElement: HTMLElement | undefined;

export async function bootstrap(): Promise<void> {}

export async function mount(props: SingleSpaProps): Promise<void> {
  const host =
    props.domElement ??
    props.domElementGetter?.() ??
    document.getElementById("single-spa-application:@pc4ucode/mfe-shell-angular") ??
    document.body;
  shellElement = document.createElement("portfolio-shell");
  host.append(shellElement);
  applicationRef = await bootstrapApplication(AppComponent, appConfig);
}

export async function unmount(): Promise<void> {
  applicationRef?.destroy();
  shellElement?.remove();
  applicationRef = undefined;
  shellElement = undefined;
}
