import * as THREE from "three";
import {
  ActiveSceneState,
  clamp01,
  lerp,
  smoothstep,
} from "./threeGorgesConfig";

export type ProjectedMarkers = {
  yangtzeRiver: { x: number; y: number; visible: boolean };
  diversionChannel: { x: number; y: number; visible: boolean };
  cofferdam: { x: number; y: number; visible: boolean };
  damSpanLeft: { x: number; y: number; visible: boolean };
  damSpanRight: { x: number; y: number; visible: boolean };
  spillway: { x: number; y: number; visible: boolean };
  turbine: { x: number; y: number; visible: boolean };
  generator: { x: number; y: number; visible: boolean };
  shipLocks: { x: number; y: number; visible: boolean };
};

type AnimatedWaveGrid = {
  mesh: THREE.Mesh;
  basePos: Float32Array;
};

type SpillwayDrop = {
  mesh: THREE.Mesh;
  phase: number;
  laneX: number;
};

type EnergyPulse = {
  mesh: THREE.Mesh;
  phase: number;
  wireIndex: number;
};

export class ThreeGorgesWorld {
  public readonly renderer: THREE.WebGLRenderer;
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;
  private readonly width: number;
  private readonly height: number;

  // Groups & dynamic meshes
  private ghostDamGroup = new THREE.Group();
  private mountainRightInner: THREE.Mesh;
  private diversionWaterGrid: AnimatedWaveGrid;
  private diversionArrows: THREE.Mesh[] = [];
  private cofferdamUpBlocks: THREE.Mesh[] = [];
  private cofferdamDownBlocks: THREE.Mesh[] = [];
  private basinWater: THREE.Mesh;

  private strataTop: THREE.Mesh;
  private excavationCut: THREE.Mesh;
  private damBlocks: {
    mesh: THREE.Mesh;
    targetY: number;
    order: number;
    isPowerhouseCut: boolean;
  }[] = [];
  private cranes: { group: THREE.Group; jib: THREE.Group; cable: THREE.Mesh }[] = [];

  private upstreamWaterGrid: AnimatedWaveGrid;
  private downstreamWaterGrid: AnimatedWaveGrid;
  private spillwayGates: THREE.Mesh[] = [];
  private spillwayFlows: THREE.Mesh[] = [];
  private splashParticles: SpillwayDrop[] = [];

  private powerhouseWallDoor: THREE.Mesh | null = null;
  private powerhouseLight: THREE.PointLight;
  private turbineRunner: THREE.Group;
  private generatorRotor: THREE.Mesh;
  private penstockWaterPulses: THREE.Mesh[] = [];
  private energyPulses: EnergyPulse[] = [];

  private lockChamberWaters: THREE.Mesh[] = [];
  private lockGates: THREE.Mesh[] = [];
  private cargoShip: THREE.Group;

  private readonly tmpVec = new THREE.Vector3();

  constructor(canvas: HTMLCanvasElement, width: number, height: number) {
    this.width = width;
    this.height = height;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
      preserveDrawingBuffer: true,
    });
    this.renderer.setSize(width, height, false);
    this.renderer.setPixelRatio(1);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.BasicShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xeef4fa);
    this.scene.fog = new THREE.FogExp2(0xeef4fa, 0.0045);

    this.camera = new THREE.PerspectiveCamera(54, width / height, 0.25, 240);
    this.camera.position.set(0, 14, 36);

    // Studio documentary lighting
    const hemi = new THREE.HemisphereLight(0xf0f9ff, 0x6b7f5e, 1.15);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff7ed, 2.0);
    sun.position.set(34, 48, 28);
    sun.castShadow = true;
    sun.shadow.mapSize.set(512, 512);
    sun.shadow.camera.near = 5;
    sun.shadow.camera.far = 140;
    sun.shadow.camera.left = -45;
    sun.shadow.camera.right = 45;
    sun.shadow.camera.top = 45;
    sun.shadow.camera.bottom = -45;
    sun.shadow.bias = -0.0005;
    this.scene.add(sun);

    const rim = new THREE.DirectionalLight(0xbae6fd, 0.55);
    rim.position.set(-30, 22, -35);
    this.scene.add(rim);

    // 1. Riverbed & underground geological strata (for cutaway scenes)
    const bedrockMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      roughness: 0.92,
    });
    const bedrock = new THREE.Mesh(new THREE.BoxGeometry(120, 4, 140), bedrockMat);
    bedrock.position.set(0, -6.5, 0);
    bedrock.receiveShadow = true;
    this.scene.add(bedrock);

    const rockLayer = new THREE.Mesh(
      new THREE.BoxGeometry(118, 2.2, 138),
      new THREE.MeshStandardMaterial({ color: 0x7c8798, roughness: 0.88 })
    );
    rockLayer.position.set(0, -3.6, 0);
    rockLayer.receiveShadow = true;
    this.scene.add(rockLayer);

    this.strataTop = new THREE.Mesh(
      new THREE.BoxGeometry(116, 1.0, 136),
      new THREE.MeshStandardMaterial({ color: 0xc2a878, roughness: 0.9 })
    );
    this.strataTop.position.set(0, -2.0, 0);
    this.strataTop.receiveShadow = true;
    this.scene.add(this.strataTop);

    // Concrete foundation excavation pad (reveals during Scene 4)
    this.excavationCut = new THREE.Mesh(
      new THREE.BoxGeometry(43, 0.8, 7.6),
      new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.85 })
    );
    this.excavationCut.position.set(0, -2.35, 0);
    this.excavationCut.receiveShadow = true;
    this.scene.add(this.excavationCut);

    // 2. Yangtze Gorge Mountains (left bank, right bank, distant ridge)
    const greenDark = new THREE.MeshStandardMaterial({
      color: 0x4d7c43,
      roughness: 0.9,
      flatShading: true,
    });
    const greenMid = new THREE.MeshStandardMaterial({
      color: 0x659b52,
      roughness: 0.88,
      flatShading: true,
    });
    const rockBank = new THREE.MeshStandardMaterial({
      color: 0x8b95a3,
      roughness: 0.85,
      flatShading: true,
    });

    // Left bank massif (outside lock complex x < -31)
    const leftBank = new THREE.Mesh(new THREE.BoxGeometry(36, 18, 136), rockBank);
    leftBank.position.set(-46, 5.5, 0);
    leftBank.receiveShadow = true;
    leftBank.castShadow = true;
    this.scene.add(leftBank);

    const leftRidge = new THREE.Mesh(new THREE.ConeGeometry(24, 24, 6), greenMid);
    leftRidge.position.set(-42, 18, -14);
    leftRidge.castShadow = true;
    this.scene.add(leftRidge);

    const leftRidge2 = new THREE.Mesh(new THREE.ConeGeometry(20, 20, 6), greenDark);
    leftRidge2.position.set(-39, 16, 22);
    leftRidge2.castShadow = true;
    this.scene.add(leftRidge2);

    // Closer 9:16 portrait canyon slopes & distant Three Gorges horizon peaks
    const canyonPeaks: [number, number, number, number, number, THREE.Material][] = [
      [-23, 8, -26, 12, 20, greenMid],
      [-21, 7, -46, 14, 22, greenDark],
      [-24, 6, 14, 10, 16, greenDark],
      [25, 8, -24, 13, 21, greenMid],
      [23, 7, -46, 14, 22, greenDark],
      [26, 6, 16, 11, 17, greenDark],
      [-9, 9, -64, 18, 24, greenMid],
      [11, 10, -68, 20, 26, greenDark],
    ];
    canyonPeaks.forEach(([px, py, pz, r, h, mat]) => {
      const peak = new THREE.Mesh(new THREE.ConeGeometry(r, h, 6), mat);
      peak.position.set(px, py, pz);
      this.scene.add(peak);
    });

    // Right bank massif + carved inner terrace (moves/carves during diversion channel scene)
    const rightOuter = new THREE.Mesh(new THREE.BoxGeometry(34, 18, 136), rockBank);
    rightOuter.position.set(42, 5.5, 0);
    rightOuter.receiveShadow = true;
    rightOuter.castShadow = true;
    this.scene.add(rightOuter);

    const rightRidge1 = new THREE.Mesh(new THREE.ConeGeometry(24, 25, 6), greenMid);
    rightRidge1.position.set(40, 18, -12);
    rightRidge1.castShadow = true;
    this.scene.add(rightRidge1);

    const rightRidge2 = new THREE.Mesh(new THREE.ConeGeometry(20, 21, 6), greenDark);
    rightRidge2.position.set(38, 16, 20);
    rightRidge2.castShadow = true;
    this.scene.add(rightRidge2);

    // Inner right-bank terrain block that sinks/opens into diversion channel
    this.mountainRightInner = new THREE.Mesh(
      new THREE.BoxGeometry(9, 4.4, 56),
      new THREE.MeshStandardMaterial({ color: 0x739c58, roughness: 0.9 })
    );
    this.mountainRightInner.position.set(20, 0.2, 0);
    this.mountainRightInner.receiveShadow = true;
    this.scene.add(this.mountainRightInner);

    // 3. Water meshes (Upstream Reservoir, Downstream River, Cofferdam Isolated Basin, Diversion Channel)
    this.upstreamWaterGrid = this.createWaterGrid(43, 68, 0x0ea5e9, 0.88);
    this.upstreamWaterGrid.mesh.position.set(0, 0, -35.5);
    this.scene.add(this.upstreamWaterGrid.mesh);

    this.downstreamWaterGrid = this.createWaterGrid(43, 68, 0x0284c7, 0.88);
    this.downstreamWaterGrid.mesh.position.set(0, 0, 35.5);
    this.scene.add(this.downstreamWaterGrid.mesh);

    // Center work-zone river basin (between Z=-9.5 and Z=+9.5)
    this.basinWater = new THREE.Mesh(
      new THREE.BoxGeometry(36, 2.2, 19),
      new THREE.MeshStandardMaterial({
        color: 0x0ea5e9,
        transparent: true,
        opacity: 0.84,
        roughness: 0.22,
        metalness: 0.1,
      })
    );
    this.basinWater.position.set(-2, -1.0, 0);
    this.scene.add(this.basinWater);

    // Diversion channel water along right side (X = 20, Z = -28..+28)
    this.diversionWaterGrid = this.createWaterGrid(7.8, 56, 0x38bdf8, 0.9);
    this.diversionWaterGrid.mesh.position.set(20, -0.5, 0);
    this.scene.add(this.diversionWaterGrid.mesh);

    // Animated 3D diversion flow arrows
    const arrowMat = new THREE.MeshStandardMaterial({
      color: 0x0369a1,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.45,
    });
    for (let i = 0; i < 6; i++) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.9, 2.2, 4), arrowMat);
      cone.rotation.x = Math.PI / 2;
      cone.position.set(20, 0.8, -22 + i * 8.5);
      this.scene.add(cone);
      this.diversionArrows.push(cone);
    }

    // 4. Transparent Ghost Outline of Future Dam (Scene 1 & 2)
    const ghostMesh = new THREE.Mesh(
      new THREE.BoxGeometry(42, 9.2, 6.2),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
      })
    );
    ghostMesh.position.set(0, 2.1, 0);
    const ghostEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(42, 9.2, 6.2)),
      new THREE.LineBasicMaterial({ color: 0x0284c7, transparent: true, opacity: 0.85 })
    );
    ghostEdges.position.copy(ghostMesh.position);
    this.ghostDamGroup.add(ghostMesh, ghostEdges);
    this.scene.add(this.ghostDamGroup);

    // 5. Cofferdam temporary rock/concrete barriers (10 upstream + 10 downstream)
    const cofferMat = new THREE.MeshStandardMaterial({
      color: 0xa89f91,
      roughness: 0.85,
      flatShading: true,
    });
    for (let i = 0; i < 10; i++) {
      const bx = -16.5 + i * 3.2;
      const up = new THREE.Mesh(new THREE.BoxGeometry(3.1, 4.2, 2.2), cofferMat);
      up.position.set(bx, -0.4, -9.5);
      up.castShadow = true;
      up.receiveShadow = true;
      this.scene.add(up);
      this.cofferdamUpBlocks.push(up);

      const dn = new THREE.Mesh(new THREE.BoxGeometry(3.1, 4.2, 2.2), cofferMat);
      dn.position.set(bx, -0.4, 9.5);
      dn.castShadow = true;
      dn.receiveShadow = true;
      this.scene.add(dn);
      this.cofferdamDownBlocks.push(dn);
    }

    // 6. Main Concrete Dam Blocks (16 monoliths forming 2.3km wall) + Tower Cranes
    const concreteMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.72,
      metalness: 0.06,
    });
    const concreteDarkMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.78,
    });

    // 16 monoliths across X = -20..+20; leave powerhouse recess behind door & spillway bays in center
    const cols = 16;
    const widthPerBlock = 42 / cols;
    for (let c = 0; c < cols; c++) {
      const bx = -21 + widthPerBlock * 0.5 + c * widthPerBlock;
      const isSpillway = c >= 6 && c <= 10;
      const isPowerhouseCut = c >= 2 && c <= 4;

      // Lower foundation tier (row 0) and upper crest tier (row 1)
      const lowerH = isSpillway ? 6.6 : 4.8;
      const upperH = isSpillway ? 1.8 : 4.4;

      const lowerMesh = new THREE.Mesh(
        new THREE.BoxGeometry(widthPerBlock - 0.08, lowerH, 5.8),
        concreteDarkMat
      );
      lowerMesh.castShadow = true;
      lowerMesh.receiveShadow = true;
      const lowerTargetY = -2.4 + lowerH / 2;
      lowerMesh.position.set(bx, lowerTargetY, 0);
      this.scene.add(lowerMesh);
      this.damBlocks.push({
        mesh: lowerMesh,
        targetY: lowerTargetY,
        order: c * 0.4,
        isPowerhouseCut,
      });

      const upperMesh = new THREE.Mesh(
        new THREE.BoxGeometry(widthPerBlock - 0.08, upperH, isSpillway ? 4.4 : 4.6),
        concreteMat
      );
      upperMesh.castShadow = true;
      upperMesh.receiveShadow = true;
      const upperTargetY = -2.4 + lowerH + upperH / 2;
      upperMesh.position.set(bx, upperTargetY, isSpillway ? -0.4 : -0.4);
      this.scene.add(upperMesh);
      this.damBlocks.push({
        mesh: upperMesh,
        targetY: upperTargetY,
        order: 6.5 + c * 0.4,
        isPowerhouseCut,
      });

      // Powerhouse front cutaway door mesh (hides internal chamber until Scene 6)
      if (isPowerhouseCut && c === 3) {
        this.powerhouseWallDoor = new THREE.Mesh(
          new THREE.BoxGeometry(widthPerBlock * 3.1, 7.6, 1.4),
          concreteMat
        );
        this.powerhouseWallDoor.position.set(-11.8, 1.8, 2.7);
        this.powerhouseWallDoor.castShadow = true;
        this.scene.add(this.powerhouseWallDoor);
      }
    }

    // Add 4 animated tower cranes (for Scene 4 construction)
    const craneMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.45 });
    const craneAccent = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.45 });
    [-14, -5, 5, 14].forEach((cx) => {
      const group = new THREE.Group();
      group.position.set(cx, -2.2, 4.6);

      const mast = new THREE.Mesh(new THREE.BoxGeometry(0.55, 13.5, 0.55), craneMat);
      mast.position.y = 6.75;
      mast.castShadow = true;
      group.add(mast);

      const jib = new THREE.Group();
      jib.position.y = 13.3;
      const arm = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.45, 0.55), craneAccent);
      arm.position.x = 1.6;
      jib.add(arm);

      const counter = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.8, 0.9), craneMat);
      counter.position.x = -2.2;
      jib.add(counter);

      const cable = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.05, 3.2, 6),
        new THREE.MeshStandardMaterial({ color: 0x1e293b })
      );
      cable.position.set(3.8, -1.6, 0);
      jib.add(cable);

      group.add(jib);
      this.scene.add(group);
      this.cranes.push({ group, jib, cable });
    });

    // 7. Spillway Steel Gates & Cascading Water + Splash Particles (Scene 5)
    const gateMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.5,
      roughness: 0.35,
    });
    const flowMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.25,
      transparent: true,
      opacity: 0.86,
      roughness: 0.2,
    });
    for (let g = 0; g < 5; g++) {
      const gx = -5.2 + g * 2.6;
      const gate = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.2, 0.6), gateMat);
      gate.position.set(gx, 4.8, 1.4);
      gate.castShadow = true;
      this.scene.add(gate);
      this.spillwayGates.push(gate);

      const flow = new THREE.Mesh(new THREE.BoxGeometry(1.9, 6.2, 1.2), flowMat);
      flow.position.set(gx, 2.2, 2.7);
      flow.rotation.x = -0.38;
      this.scene.add(flow);
      this.spillwayFlows.push(flow);
    }

    const splashMat = new THREE.MeshStandardMaterial({
      color: 0xf0f9ff,
      emissive: 0xbae6fd,
      emissiveIntensity: 0.3,
      transparent: true,
      opacity: 0.9,
    });
    for (let s = 0; s < 75; s++) {
      const drop = new THREE.Mesh(new THREE.SphereGeometry(0.24, 6, 6), splashMat);
      this.scene.add(drop);
      this.splashParticles.push({
        mesh: drop,
        phase: (s * 0.137) % 1,
        laneX: -5.4 + ((s % 5) * 2.7) + ((s % 3) - 1) * 0.32,
      });
    }

    // 8. Hydroelectric Powerhouse Cutaway Interior (open front Z > 0 for clean cutaway view)
    const chamberMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.8,
    });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(7.6, 6.4, 0.5), chamberMat);
    backWall.position.set(-11.8, 1.5, -2.0);
    this.scene.add(backWall);

    const floorPad = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.5, 4.6), chamberMat);
    floorPad.position.set(-11.8, -1.6, 0.2);
    this.scene.add(floorPad);

    const sideWallL = new THREE.Mesh(new THREE.BoxGeometry(0.4, 6.4, 4.6), chamberMat);
    sideWallL.position.set(-15.5, 1.5, 0.2);
    this.scene.add(sideWallL);

    const sideWallR = new THREE.Mesh(new THREE.BoxGeometry(0.4, 6.4, 4.6), chamberMat);
    sideWallR.position.set(-8.1, 1.5, 0.2);
    this.scene.add(sideWallR);

    this.powerhouseLight = new THREE.PointLight(0xfef3c7, 0, 22);
    this.powerhouseLight.position.set(-11.8, 3.4, 4.2);
    this.scene.add(this.powerhouseLight);

    // Curved penstock intake pipe
    const penstock = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.65, 5.2, 14),
      new THREE.MeshStandardMaterial({
        color: 0x475569,
        metalness: 0.6,
        roughness: 0.3,
        transparent: true,
        opacity: 0.72,
      })
    );
    penstock.position.set(-13.4, 1.8, -0.5);
    penstock.rotation.z = 0.62;
    this.scene.add(penstock);

    // Rushing water spheres inside penstock
    for (let p = 0; p < 8; p++) {
      const wp = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 8, 8),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.5 })
      );
      this.scene.add(wp);
      this.penstockWaterPulses.push(wp);
    }

    // Francis Turbine Runner (bronze/gold)
    this.turbineRunner = new THREE.Group();
    this.turbineRunner.position.set(-11.8, 0.1, 0.4);
    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.7, 0.9, 14),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.7, roughness: 0.25 })
    );
    this.turbineRunner.add(hub);
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      metalness: 0.75,
      roughness: 0.2,
    });
    for (let b = 0; b < 12; b++) {
      const ang = (b / 12) * Math.PI * 2;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.52, 0.12), bladeMat);
      blade.position.set(Math.cos(ang) * 0.95, 0, Math.sin(ang) * 0.95);
      blade.rotation.y = -ang + 0.4;
      blade.rotation.x = 0.35;
      this.turbineRunner.add(blade);
    }
    this.scene.add(this.turbineRunner);

    // Vertical shaft + Generator housing + rotor
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.2, 2.8, 12),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 })
    );
    shaft.position.set(-11.8, 1.5, 0.4);
    this.scene.add(shaft);

    const stator = new THREE.Mesh(
      new THREE.CylinderGeometry(1.35, 1.35, 1.4, 20),
      new THREE.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.45, roughness: 0.35 })
    );
    stator.position.set(-11.8, 2.9, 0.4);
    this.scene.add(stator);

    this.generatorRotor = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 0.85, 1.55, 16),
      new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.7, roughness: 0.25 })
    );
    this.generatorRotor.position.set(-11.8, 2.9, 0.4);
    this.scene.add(this.generatorRotor);

    // Transmission towers on dam crest + glowing energy pulses
    const pylonMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.5 });
    [-11.8, -18.5].forEach((tx) => {
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.45, 4.2, 4), pylonMat);
      tower.position.set(tx, 9.0, 0);
      this.scene.add(tower);
      const crossbar = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.15, 0.15), pylonMat);
      crossbar.position.set(tx, 10.6, 0);
      this.scene.add(crossbar);
    });

    const pulseMat = new THREE.MeshStandardMaterial({
      color: 0xfde047,
      emissive: 0xfacc15,
      emissiveIntensity: 1.2,
    });
    for (let ep = 0; ep < 10; ep++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), pulseMat);
      this.scene.add(m);
      this.energyPulses.push({ mesh: m, phase: ep / 10, wireIndex: ep % 2 });
    }

    // 9. Five-Stage Ship Locks (Left bank X = -27.5, Z = -28..+28)
    const lockWallMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.75 });
    const leftLockWall = new THREE.Mesh(new THREE.BoxGeometry(0.9, 10.5, 56), lockWallMat);
    leftLockWall.position.set(-30.2, 3.0, 0);
    leftLockWall.castShadow = true;
    this.scene.add(leftLockWall);

    const rightLockWall = new THREE.Mesh(new THREE.BoxGeometry(0.9, 10.5, 56), lockWallMat);
    rightLockWall.position.set(-24.8, 3.0, 0);
    rightLockWall.castShadow = true;
    this.scene.add(rightLockWall);

    const lockWaterMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      transparent: true,
      opacity: 0.88,
      roughness: 0.2,
    });
    const lockGateMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4 });
    for (let s = 0; s < 5; s++) {
      const sz = -22 + s * 11;
      const chamberBaseY = 4.6 - s * 1.15;
      const floor = new THREE.Mesh(new THREE.BoxGeometry(5.2, 5.0, 10.8), lockWallMat);
      floor.position.set(-27.5, chamberBaseY - 3.0, sz);
      this.scene.add(floor);

      const water = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.4, 10.4), lockWaterMat);
      water.position.set(-27.5, chamberBaseY, sz);
      this.scene.add(water);
      this.lockChamberWaters.push(water);
    }

    for (let g = 0; g < 6; g++) {
      const gz = -27.5 + g * 11;
      const gate = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.2, 0.35), lockGateMat);
      gate.position.set(-27.5, 5.4 - g * 1.0, gz);
      this.scene.add(gate);
      this.lockGates.push(gate);
    }

    // 3D Cargo Ship
    this.cargoShip = new THREE.Group();
    const hull = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.9, 5.4),
      new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.5 })
    );
    hull.position.y = 0.45;
    hull.castShadow = true;
    this.cargoShip.add(hull);

    const bridge = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 1.2, 1.1),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 })
    );
    bridge.position.set(0, 1.35, -1.7);
    this.cargoShip.add(bridge);

    [0x2563eb, 0xf97316, 0x16a34a].forEach((col, ci) => {
      const cont = new THREE.Mesh(
        new THREE.BoxGeometry(1.6, 0.7, 0.95),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.5 })
      );
      cont.position.set(0, 1.25, -0.2 + ci * 1.05);
      this.cargoShip.add(cont);
    });
    this.cargoShip.position.set(-27.5, 5.1, -24);
    this.scene.add(this.cargoShip);
  }

  private createWaterGrid(
    w: number,
    d: number,
    colorHex: number,
    opacity: number
  ): AnimatedWaveGrid {
    const geo = new THREE.PlaneGeometry(w, d, 18, 22);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const basePos = new Float32Array(pos.array.length);
    basePos.set(pos.array);

    const mat = new THREE.MeshStandardMaterial({
      color: colorHex,
      transparent: true,
      opacity,
      roughness: 0.18,
      metalness: 0.15,
      flatShading: true,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    return { mesh, basePos };
  }

  private animateWaterGrid(grid: AnimatedWaveGrid, sec: number, amp = 0.18, speed = 2.4): void {
    const pos = grid.mesh.geometry.attributes.position as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;
    const base = grid.basePos;
    for (let i = 0; i < arr.length; i += 3) {
      const x = base[i];
      const z = base[i + 2];
      arr[i + 1] =
        base[i + 1] +
        Math.sin(z * 0.32 - sec * speed) * amp +
        Math.cos(x * 0.4 + sec * (speed * 0.7)) * (amp * 0.55);
    }
    pos.needsUpdate = true;
  }

  private projectPoint(x: number, y: number, z: number): { x: number; y: number; visible: boolean } {
    this.tmpVec.set(x, y, z).project(this.camera);
    const visible = this.tmpVec.z >= -1 && this.tmpVec.z <= 1;
    return {
      x: (this.tmpVec.x * 0.5 + 0.5) * this.width,
      y: (-this.tmpVec.y * 0.5 + 0.5) * this.height,
      visible,
    };
  }

  public updateAndRender(state: ActiveSceneState): ProjectedMarkers {
    const { sec, id, t } = state;

    // 1. Animate river & diversion water waves
    this.animateWaterGrid(this.upstreamWaterGrid, sec, 0.16, 2.5);
    this.animateWaterGrid(this.downstreamWaterGrid, sec, 0.2, 3.0);
    this.animateWaterGrid(this.diversionWaterGrid, sec, 0.14, 3.6);

    // 2. Ghost dam visibility (Scenes 1 & 2)
    const ghostAlpha =
      id === "challenge"
        ? smoothstep(0.35, 0.7, t)
        : id === "riverProblem"
          ? 1
          : 0;
    this.ghostDamGroup.visible = ghostAlpha > 0.02;

    // 3. Diversion channel terrain & flow arrows (Scene 3+)
    const divActive =
      id === "diversion"
        ? smoothstep(0.05, 0.35, t)
        : state.index > 2 && state.index < 7
          ? 1
          : state.index === 7
            ? 1 - smoothstep(0, 0.5, t)
            : 0;
    this.mountainRightInner.position.y = lerp(0.4, -3.2, divActive);
    this.diversionWaterGrid.mesh.visible = divActive > 0.05;
    this.diversionWaterGrid.mesh.position.y = lerp(-2.8, -0.3, divActive);

    this.diversionArrows.forEach((arrow, i) => {
      arrow.visible = id === "diversion" && divActive > 0.25;
      const offset = ((sec * 7 + i * 9) % 52) - 26;
      arrow.position.z = offset;
    });

    // 4. Cofferdams (Scene 3 -> dismantled in Scene 8)
    const cofferBuild =
      id === "diversion"
        ? smoothstep(0.4, 0.85, t)
        : state.index >= 3 && state.index < 7
          ? 1
          : state.index === 7
            ? 1 - smoothstep(0.1, 0.6, t)
            : 0;
    this.cofferdamUpBlocks.forEach((b, idx) => {
      const localP = smoothstep(idx * 0.07, idx * 0.07 + 0.25, cofferBuild);
      b.visible = localP > 0.02;
      b.position.y = lerp(-5.0, -0.3, localP);
    });
    this.cofferdamDownBlocks.forEach((b, idx) => {
      const localP = smoothstep(idx * 0.07, idx * 0.07 + 0.25, cofferBuild);
      b.visible = localP > 0.02;
      b.position.y = lerp(-5.0, -0.3, localP);
    });

    // Basin water drains when cofferdams close
    const drainP =
      id === "diversion"
        ? smoothstep(0.62, 0.96, t)
        : state.index >= 3
          ? 1
          : 0;
    this.basinWater.visible = drainP < 0.99;
    this.basinWater.position.y = lerp(-0.9, -4.2, drainP);

    // 5. Concrete Dam Growth + Excavation + Cranes (Scene 4+)
    const excP =
      id === "concreteDam"
        ? smoothstep(0.0, 0.22, t)
        : state.index > 3
          ? 1
          : 0;
    this.excavationCut.visible = excP > 0.02;
    this.excavationCut.scale.y = Math.max(0.05, excP);

    const damBuildP =
      id === "concreteDam"
        ? smoothstep(0.18, 0.95, t)
        : state.index > 3
          ? 1
          : 0;
    const inPowerhouse = id === "powerhouse";
    this.damBlocks.forEach(({ mesh, targetY, order, isPowerhouseCut }) => {
      if (inPowerhouse && isPowerhouseCut) {
        mesh.visible = false;
        return;
      }
      const normOrder = order / 13.0;
      const localP = smoothstep(normOrder * 0.72, normOrder * 0.72 + 0.28, damBuildP);
      mesh.visible = localP > 0.02;
      mesh.scale.y = Math.max(0.01, localP);
      mesh.position.y = targetY - (1 - localP) * 2.5;
    });

    const cranesActive = id === "concreteDam";
    this.cranes.forEach((c, idx) => {
      c.group.visible = cranesActive;
      if (cranesActive) {
        c.jib.rotation.y = Math.sin(sec * 1.1 + idx * 1.4) * 0.75;
        c.cable.scale.y = 0.6 + 0.4 * Math.abs(Math.sin(sec * 1.7 + idx));
      }
    });

    // 6. Upstream Reservoir Water Level
    let reservoirY = 0;
    if (state.index < 4) {
      reservoirY = 0;
    } else if (id === "spillways") {
      reservoirY = lerp(1.5, 4.8, smoothstep(0.0, 0.35, t));
    } else if (id === "powerhouse" || id === "shipLocks") {
      reservoirY = 4.6;
    } else if (id === "fillReservoir") {
      // Staged filling
      const stage1 = smoothstep(0.05, 0.3, t) * 1.8;
      const stage2 = smoothstep(0.35, 0.65, t) * 1.8;
      const stage3 = smoothstep(0.7, 0.95, t) * 1.7;
      reservoirY = 0.2 + stage1 + stage2 + stage3;
    } else {
      reservoirY = 5.5;
    }
    this.upstreamWaterGrid.mesh.position.y = reservoirY;

    // 7. Spillway Steel Gates & Water Release (Scene 5 + Scene 9 close-up)
    let gateLift = 0;
    if (id === "spillways") {
      gateLift = smoothstep(0.32, 0.6, t);
    } else if (id === "finalReveal") {
      gateLift = 0.55 * (1 - smoothstep(0.1, 0.45, t)) + 0.25;
    }
    this.spillwayGates.forEach((gate) => {
      gate.visible = state.index >= 3;
      gate.position.y = 4.8 + gateLift * 2.4;
    });
    this.spillwayFlows.forEach((flow, idx) => {
      flow.visible = gateLift > 0.08;
      flow.scale.y = Math.max(0.05, gateLift);
      flow.material = flow.material as THREE.MeshStandardMaterial;
      (flow.material as THREE.MeshStandardMaterial).opacity = 0.55 + Math.sin(sec * 8 + idx) * 0.18;
    });
    this.splashParticles.forEach((sp) => {
      sp.mesh.visible = gateLift > 0.12;
      if (sp.mesh.visible) {
        const cycle = (sec * 1.45 + sp.phase) % 1;
        sp.mesh.position.set(
          sp.laneX + Math.sin(cycle * 9 + sp.phase * 12) * 0.45,
          lerp(3.5, -0.4, cycle * cycle) + Math.sin(cycle * Math.PI) * 0.9,
          lerp(2.2, 8.2, cycle)
        );
        const s = 0.6 + Math.sin(cycle * Math.PI) * 1.1;
        sp.mesh.scale.setScalar(s);
      }
    });

    // 8. Hydroelectric Powerhouse Cutaway (Scene 6)
    if (this.powerhouseWallDoor) {
      this.powerhouseWallDoor.visible = !inPowerhouse && state.index >= 4;
    }
    this.powerhouseLight.intensity = inPowerhouse ? 4.5 : 0;

    if (inPowerhouse || state.index > 5) {
      const spinSpeed = inPowerhouse ? 6.5 : 3.0;
      this.turbineRunner.rotation.y = sec * spinSpeed;
      this.generatorRotor.rotation.y = sec * spinSpeed;
    }

    this.penstockWaterPulses.forEach((wp, i) => {
      wp.visible = inPowerhouse;
      const p = (sec * 1.4 + i / this.penstockWaterPulses.length) % 1;
      wp.position.set(lerp(-14.6, -12.0, p), lerp(3.4, 0.2, p), lerp(-2.2, 0.4, p));
    });

    this.energyPulses.forEach((ep) => {
      ep.mesh.visible = inPowerhouse;
      const p = (sec * 1.2 + ep.phase) % 1;
      if (ep.wireIndex === 0) {
        // From generator up to dam crest pylon
        ep.mesh.position.set(-11.8, lerp(3.6, 10.6, p), lerp(0.4, 0.0, p));
      } else {
        // Across transmission line between pylons
        ep.mesh.position.set(lerp(-11.8, -18.5, p), 10.6 - Math.sin(p * Math.PI) * 0.4, 0);
      }
    });

    // 9. Five-Stage Ship Locks & Cargo Ship (Scene 7+)
    const locksVisible = state.index >= 6 || (id === "concreteDam" && t > 0.7);
    this.cargoShip.visible = locksVisible;
    this.lockGates.forEach((g) => (g.visible = locksVisible));
    this.lockChamberWaters.forEach((w) => (w.visible = locksVisible));

    if (locksVisible) {
      const lockProgress =
        id === "shipLocks"
          ? smoothstep(0.05, 0.95, t)
          : state.index > 6
            ? 1
            : 0;
      const shipZ = lerp(-23.5, 24.5, lockProgress);
      const stageFloat = lockProgress * 4;
      const shipY = lerp(5.2, 0.55, stageFloat / 4);
      this.cargoShip.position.set(-27.5, shipY, shipZ);

      this.lockChamberWaters.forEach((w, s) => {
        const stageCenter = s / 4;
        const targetOffset = Math.sin(clamp01(1 - Math.abs(lockProgress - stageCenter) * 4) * Math.PI) * 0.45;
        w.position.y = 4.6 - s * 1.15 - targetOffset;
      });
      this.lockGates.forEach((gate, gIdx) => {
        const gatePos = gIdx / 5;
        const dist = Math.abs(lockProgress - gatePos);
        const open = dist < 0.09 ? 1 - dist / 0.09 : 0;
        gate.scale.x = lerp(1, 0.15, open);
      });
    }

    // 10. Camera Choreography (unique meaningful motion per scene!)
    this.updateCamera(state);

    this.renderer.render(this.scene, this.camera);

    return {
      yangtzeRiver: this.projectPoint(0, 1.2, 4),
      diversionChannel: this.projectPoint(20, 1.5, 0),
      cofferdam: this.projectPoint(-2, 1.5, -9.5),
      damSpanLeft: this.projectPoint(-21, 7.8, 0),
      damSpanRight: this.projectPoint(21, 7.8, 0),
      spillway: this.projectPoint(0, 5.2, 2.5),
      turbine: this.projectPoint(-11.8, 0.1, 0.4),
      generator: this.projectPoint(-11.8, 3.0, 0.4),
      shipLocks: this.projectPoint(-27.5, 6.2, 0),
    };
  }

  private updateCamera(state: ActiveSceneState): void {
    const { id, t } = state;

    switch (id) {
      case "challenge": {
        // Forward fly-in over Yangtze River + zoom toward future dam site
        const posZ = lerp(42, 25, smoothstep(0, 1, t));
        const posY = lerp(17, 11, smoothstep(0, 1, t));
        const posX = lerp(-4, 2, t);
        this.camera.position.set(posX, posY, posZ);
        this.camera.lookAt(0, 1.5, 0);
        break;
      }
      case "riverProblem": {
        // Sideways cross-section camera skimming slightly below water surface
        const posX = lerp(-13, 12, t);
        const posY = lerp(0.8, -0.55, smoothstep(0, 0.45, t));
        this.camera.position.set(posX, posY, 10.5);
        this.camera.lookAt(posX * 0.25, -0.4, 0);
        break;
      }
      case "diversion": {
        // Smooth camera orbit revealing diversion channel & dry cofferdam basin
        const angle = lerp(0.28, 1.05, smoothstep(0, 1, t));
        const radius = lerp(34, 30, t);
        this.camera.position.set(
          Math.sin(angle) * radius + 4,
          lerp(16, 20, t),
          Math.cos(angle) * radius
        );
        this.camera.lookAt(5, 0.5, 0);
        break;
      }
      case "concreteDam": {
        // Underground cutaway -> climb upward as concrete blocks stack -> wide 2.3km view
        const climb = smoothstep(0.15, 0.85, t);
        const pull = smoothstep(0.75, 1.0, t);
        this.camera.position.set(
          lerp(-6, 4, t),
          lerp(-1.2, 13.5, climb) + pull * 4,
          lerp(18, 36, pull)
        );
        this.camera.lookAt(0, lerp(-1.5, 3.5, climb), 0);
        break;
      }
      case "spillways": {
        // Push to spillway gates then track cascading water downward
        const track = smoothstep(0.45, 0.95, t);
        this.camera.position.set(
          lerp(7, 2, t),
          lerp(11, 4.2, track),
          lerp(18, 12.5, track)
        );
        this.camera.lookAt(0, lerp(5.0, 1.2, track), lerp(0.5, 5.5, track));
        break;
      }
      case "powerhouse": {
        // Fly through dam wall into powerhouse cutaway + rotate around turbine/generator
        const enter = smoothstep(0.0, 0.3, t);
        const orbit = lerp(-0.22, 0.38, smoothstep(0.3, 1.0, t));
        const dist = lerp(15, 9.6, enter);
        this.camera.position.set(
          -11.8 + Math.sin(orbit) * dist,
          lerp(4.4, 2.4, enter),
          0.4 + Math.cos(orbit) * dist
        );
        this.camera.lookAt(-11.8, lerp(1.6, 2.4, smoothstep(0.5, 1.0, t)), 0.2);
        break;
      }
      case "shipLocks": {
        // Track cargo ship descending through all 5 ship-lock stages
        const shipZ = lerp(-22, 24, smoothstep(0.05, 0.95, t));
        const shipY = lerp(5.2, 0.55, t);
        this.camera.position.set(-14.5, shipY + 7.5, shipZ + 12);
        this.camera.lookAt(-27.5, shipY + 0.8, shipZ);
        break;
      }
      case "fillReservoir": {
        // Wide upstream-angled view watching staged reservoir filling
        this.camera.position.set(lerp(-12, 10, t), lerp(18, 22, t), lerp(-32, -26, t));
        this.camera.lookAt(0, 2.5, 0);
        break;
      }
      case "finalReveal": {
        // Start close to rushing tailrace water, pull backward & upward into aerial finale
        const pull = smoothstep(0.05, 0.85, t);
        this.camera.position.set(
          lerp(2, -12, pull),
          lerp(1.8, 25, pull),
          lerp(11, 46, pull)
        );
        this.camera.lookAt(0, lerp(1.5, 3.2, pull), lerp(3, -6, pull));
        break;
      }
    }
  }

  public dispose(): void {
    this.renderer.dispose();
  }
}
