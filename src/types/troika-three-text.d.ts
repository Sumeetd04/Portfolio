declare module "troika-three-text" {
  import { Mesh, Material, BufferGeometry, Object3D } from "three";

  export class Text extends Mesh<BufferGeometry, Material> {
    constructor();
    text: string;
    fontSize: number;
    color: string | number;
    maxWidth: number;
    anchorX: "left" | "center" | "right" | string;
    anchorY: "top" | "middle" | "bottom" | string;
    font: string | null;
    letterSpacing: number;
    curveRadius: number;
    sync(callback?: (err: Error | null) => void): Promise<void>;
    dispose(): void;
  }
}
