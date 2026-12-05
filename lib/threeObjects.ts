import * as THREE from 'three';

export type DomainObjectType = 'store' | 'local' | 'qr' | 'ai';

export interface BuiltThreeObject {
  group: THREE.Group;
  orbiters: THREE.Object3D[];
  scanBar?: THREE.Object3D;
  dispose: () => void;
}

function createRoundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const shape = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return shape;
}

/**
 * Builds sculpted luxury monochrome 3D objects (chrome, matte obsidian black,
 * porcelain white, frosted glass) per domain:
 * - store: Beveled designer tote bag + chrome TubeGeometry handles + beveled VIP card
 * - local: Cantilevered black/white glass pavilion + turned mirror-chrome map pin + sonar rings
 * - qr:    Sculpted curved pedestal kiosk + 7x7 3D QR relief + sweeping laser scan bar
 * - ai:    Turned ceramic AI companion dome + wraparound obsidian visor + TorusKnot neural halo
 */
export function buildDomainThreeObject(type: DomainObjectType): BuiltThreeObject {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  const group = new THREE.Group();
  const orbiters: THREE.Object3D[] = [];
  let scanBar: THREE.Object3D | undefined;

  const porcelainMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.16, metalness: 0.08 })
  );
  const obsidianMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.24, metalness: 0.55 })
  );
  const chromeMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xf4f4f5, roughness: 0.12, metalness: 0.92 })
  );
  const graphiteMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x3f3f46, roughness: 0.3, metalness: 0.72 })
  );
  const smokedGlassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xe4e4e7,
      roughness: 0.08,
      metalness: 0.08,
      transmission: 0.55,
      thickness: 0.6,
      transparent: true,
      opacity: 0.78,
    })
  );
  const darkGlassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x18181b,
      roughness: 0.08,
      metalness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: 0.88,
    })
  );
  const glowWhiteMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.85,
      roughness: 0.15,
    })
  );

  if (type === 'store') {
    // Tapered Sculpted Luxury Bag Silhouette via ExtrudeGeometry with real bevels
    const bagShape = new THREE.Shape();
    bagShape.moveTo(-0.78, -0.82);
    bagShape.lineTo(0.78, -0.82);
    bagShape.lineTo(0.66, 0.68);
    bagShape.lineTo(-0.66, 0.68);
    bagShape.closePath();

    const bagGeo = trackGeo(
      new THREE.ExtrudeGeometry(bagShape, {
        depth: 0.56,
        bevelEnabled: true,
        bevelThickness: 0.1,
        bevelSize: 0.08,
        bevelSegments: 5,
      })
    );
    bagGeo.center();
    const bagMesh = new THREE.Mesh(bagGeo, obsidianMat);
    bagMesh.position.y = -0.14;
    group.add(bagMesh);

    // Frosted Glass Diagonal Ribbon & Chrome Clasp Plate
    const glassPlateGeo = trackGeo(
      new THREE.ExtrudeGeometry(createRoundedRectShape(0.86, 0.44, 0.08), {
        depth: 0.08,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.02,
        bevelSegments: 3,
      })
    );
    glassPlateGeo.center();
    const glassPlate = new THREE.Mesh(glassPlateGeo, porcelainMat);
    glassPlate.position.set(0, -0.14, 0.38);
    group.add(glassPlate);

    const claspGeo = trackGeo(new THREE.BoxGeometry(0.32, 0.1, 0.12));
    const clasp = new THREE.Mesh(claspGeo, chromeMat);
    clasp.position.set(0, 0.22, 0.39);
    group.add(clasp);

    // Smooth Parabolic Chrome TubeGeometry Handles
    const makeHandle = (zOffset: number) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.34, 0.58, zOffset),
        new THREE.Vector3(-0.32, 1.04, zOffset),
        new THREE.Vector3(0, 1.18, zOffset),
        new THREE.Vector3(0.32, 1.04, zOffset),
        new THREE.Vector3(0.34, 0.58, zOffset),
      ]);
      const handleGeo = trackGeo(new THREE.TubeGeometry(curve, 28, 0.048, 12, false));
      return new THREE.Mesh(handleGeo, chromeMat);
    };
    group.add(makeHandle(0.18), makeHandle(-0.18));

    // Metallic Rivet Grommets
    const grommetGeo = trackGeo(new THREE.TorusGeometry(0.065, 0.02, 10, 20));
    [
      [-0.34, 0.54, 0.38],
      [0.34, 0.54, 0.38],
      [-0.34, 0.54, -0.38],
      [0.34, 0.54, -0.38],
    ].forEach(([gx, gy, gz]) => {
      const g = new THREE.Mesh(grommetGeo, chromeMat);
      g.position.set(gx, gy, gz);
      group.add(g);
    });

    // Orbiting Beveled Black & Silver Payment Card
    const cardGroup = new THREE.Group();
    const cardGeo = trackGeo(
      new THREE.ExtrudeGeometry(createRoundedRectShape(0.76, 0.48, 0.06), {
        depth: 0.04,
        bevelEnabled: true,
        bevelThickness: 0.015,
        bevelSize: 0.015,
        bevelSegments: 3,
      })
    );
    cardGeo.center();
    const cardMesh = new THREE.Mesh(cardGeo, smokedGlassMat);
    const chipGeo = trackGeo(new THREE.BoxGeometry(0.14, 0.1, 0.06));
    const chipMesh = new THREE.Mesh(chipGeo, chromeMat);
    chipMesh.position.set(-0.2, 0.04, 0.02);
    cardGroup.add(cardMesh, chipMesh);
    cardGroup.position.set(1.18, 0.38, 0.45);
    cardGroup.rotation.set(0.2, -0.4, 0.18);
    group.add(cardGroup);
    orbiters.push(cardGroup);

    // Orbiting Chrome Polyhedron Gem
    const gemGeo = trackGeo(new THREE.OctahedronGeometry(0.24, 0));
    const gem = new THREE.Mesh(gemGeo, chromeMat);
    gem.position.set(-1.14, -0.35, 0.48);
    group.add(gem);
    orbiters.push(gem);
  } else if (type === 'local') {
    // Architectural Cantilevered Black & White Glass Pavilion + Turned Chrome Map Pin
    const plinthGeo = trackGeo(
      new THREE.ExtrudeGeometry(createRoundedRectShape(2.15, 1.55, 0.16), {
        depth: 0.12,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.03,
        bevelSegments: 3,
      })
    );
    plinthGeo.center();
    const plinth = new THREE.Mesh(plinthGeo, obsidianMat);
    plinth.rotation.x = Math.PI / 2;
    plinth.position.y = -0.82;
    group.add(plinth);

    // Inner Glowing Porcelain Floor Deck
    const deckGeo = trackGeo(new THREE.BoxGeometry(1.75, 0.08, 1.15));
    const deck = new THREE.Mesh(deckGeo, glowWhiteMat);
    deck.position.y = -0.68;
    group.add(deck);

    // Smoked Glass Curtain Walls
    const facadeGeo = trackGeo(new THREE.BoxGeometry(1.62, 0.92, 1.04));
    const facade = new THREE.Mesh(facadeGeo, smokedGlassMat);
    facade.position.y = -0.18;
    group.add(facade);

    // Sleek Chrome Architectural Vertical Louvers
    const finGeo = trackGeo(new THREE.BoxGeometry(0.055, 0.95, 0.16));
    for (let i = -2; i <= 2; i++) {
      const fin = new THREE.Mesh(finGeo, obsidianMat);
      fin.position.set(i * 0.34, -0.18, 0.56);
      group.add(fin);
    }

    // Cantilevered Overhanging White Roof Slab with Bevel
    const roofGeo = trackGeo(
      new THREE.ExtrudeGeometry(createRoundedRectShape(2.1, 1.45, 0.14), {
        depth: 0.12,
        bevelEnabled: true,
        bevelThickness: 0.035,
        bevelSize: 0.035,
        bevelSegments: 3,
      })
    );
    roofGeo.center();
    const roof = new THREE.Mesh(roofGeo, porcelainMat);
    roof.rotation.x = Math.PI / 2;
    roof.position.set(0.1, 0.38, 0.08);
    group.add(roof);

    // Turned LatheGeometry Mirror-Chrome Teardrop Location Pin
    const pinGroup = new THREE.Group();
    const pinPoints: THREE.Vector2[] = [
      new THREE.Vector2(0.001, -0.52),
      new THREE.Vector2(0.11, -0.32),
      new THREE.Vector2(0.29, -0.05),
      new THREE.Vector2(0.34, 0.16),
      new THREE.Vector2(0.24, 0.38),
      new THREE.Vector2(0.001, 0.45),
    ];
    const pinGeo = trackGeo(new THREE.LatheGeometry(pinPoints, 32));
    const pinBody = new THREE.Mesh(pinGeo, chromeMat);
    const pinCoreGeo = trackGeo(new THREE.SphereGeometry(0.15, 20, 20));
    const pinCore = new THREE.Mesh(pinCoreGeo, obsidianMat);
    pinCore.position.set(0, 0.14, 0.24);
    pinGroup.add(pinBody, pinCore);
    pinGroup.position.set(0.08, 1.05, 0.12);
    group.add(pinGroup);
    orbiters.push(pinGroup);

    // Concentric Sonar Halo Ring below Pin
    const waveGeo = trackGeo(new THREE.TorusGeometry(0.56, 0.02, 10, 40));
    const wave = new THREE.Mesh(waveGeo, obsidianMat);
    wave.rotation.x = Math.PI / 2;
    wave.position.set(0.08, 0.52, 0.12);
    group.add(wave);
    orbiters.push(wave);
  } else if (type === 'qr') {
    // Curved Sculpted Pedestal + Ultra-Thin Beveled Glass QR Plaque + Animated Scan Beam
    const standCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.95, 0.35),
      new THREE.Vector3(0, -0.92, -0.18),
      new THREE.Vector3(0, -0.45, -0.32),
      new THREE.Vector3(0, 0.05, -0.14),
    ]);
    const spineGeo = trackGeo(new THREE.TubeGeometry(standCurve, 24, 0.08, 12, false));
    const spine = new THREE.Mesh(spineGeo, chromeMat);
    group.add(spine);

    const discBaseGeo = trackGeo(new THREE.CylinderGeometry(0.62, 0.68, 0.08, 32));
    const discBase = new THREE.Mesh(discBaseGeo, obsidianMat);
    discBase.position.set(0, -0.98, 0.1);
    group.add(discBase);

    // Tilted Tablet Holder Group
    const tabletGroup = new THREE.Group();
    tabletGroup.rotation.x = -0.22;
    tabletGroup.position.y = 0.08;

    const frameGeo = trackGeo(
      new THREE.ExtrudeGeometry(createRoundedRectShape(1.56, 1.78, 0.16), {
        depth: 0.09,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.025,
        bevelSegments: 4,
      })
    );
    frameGeo.center();
    const frame = new THREE.Mesh(frameGeo, darkGlassMat);
    tabletGroup.add(frame);

    // Sleek Chrome Outer Trim Frame
    const bezelEdges = trackGeo(new THREE.EdgesGeometry(frameGeo));
    const bezelMat = trackMat(
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 })
    );
    tabletGroup.add(new THREE.LineSegments(bezelEdges, bezelMat));

    // Precision 7x7 Monochrome Raised QR Voxel Matrix
    const matrix = [
      [1, 1, 1, 0, 1, 1, 1],
      [1, 0, 1, 1, 1, 0, 1],
      [1, 1, 1, 0, 1, 1, 1],
      [0, 1, 0, 1, 0, 1, 0],
      [1, 1, 1, 1, 0, 1, 1],
      [1, 0, 1, 0, 1, 0, 1],
      [1, 1, 1, 0, 1, 1, 0],
    ];
    const voxGeo = trackGeo(new THREE.BoxGeometry(0.145, 0.145, 0.055));
    matrix.forEach((row, r) => {
      row.forEach((cell, c) => {
        if (cell === 1) {
          const isFinder = (r <= 2 && c <= 2) || (r <= 2 && c >= 4) || (r >= 4 && c <= 2);
          const v = new THREE.Mesh(voxGeo, isFinder ? porcelainMat : chromeMat);
          v.position.set((c - 3) * 0.185, (3 - r) * 0.185 + 0.05, 0.07);
          tabletGroup.add(v);
        }
      });
    });

    // Sweeping Luminous Scan Bar
    const laserGeo = trackGeo(new THREE.BoxGeometry(1.42, 0.035, 0.08));
    const laserMesh = new THREE.Mesh(laserGeo, glowWhiteMat);
    laserMesh.position.set(0, 0.05, 0.12);
    tabletGroup.add(laserMesh);
    scanBar = laserMesh;

    group.add(tabletGroup);

    // Floating Chrome Orbital Timepiece Ring
    const orbRingGeo = trackGeo(new THREE.TorusGeometry(0.32, 0.04, 12, 32));
    const orbRing = new THREE.Mesh(orbRingGeo, porcelainMat);
    orbRing.position.set(1.12, 0.58, 0.35);
    orbRing.rotation.set(0.5, -0.4, 0.2);
    group.add(orbRing);
    orbiters.push(orbRing);
  } else {
    // AI Companion: LatheGeometry Aerodynamic Ceramic Dome + Curved Obsidian Visor + TorusKnot Halo
    const domePoints: THREE.Vector2[] = [
      new THREE.Vector2(0.001, -0.78),
      new THREE.Vector2(0.45, -0.74),
      new THREE.Vector2(0.76, -0.42),
      new THREE.Vector2(0.84, 0.05),
      new THREE.Vector2(0.76, 0.52),
      new THREE.Vector2(0.48, 0.8),
      new THREE.Vector2(0.001, 0.88),
    ];
    const headGeo = trackGeo(new THREE.LatheGeometry(domePoints, 36));
    const head = new THREE.Mesh(headGeo, porcelainMat);
    head.scale.set(1.06, 0.94, 0.94);
    group.add(head);

    // Seamless Curved Wraparound Obsidian Glass Visor Arc
    const visorGeo = trackGeo(
      new THREE.CylinderGeometry(0.83, 0.83, 0.56, 32, 1, false, -Math.PI * 0.36, Math.PI * 0.72)
    );
    const visor = new THREE.Mesh(visorGeo, obsidianMat);
    visor.position.set(0, 0.06, 0.03);
    group.add(visor);

    // Sleek Glowing White Optical Eye Arcs inside Visor
    const eyeGeo = trackGeo(
      new THREE.CapsuleGeometry(0.065, 0.14, 8, 16)
    );
    const eyeL = new THREE.Mesh(eyeGeo, glowWhiteMat);
    eyeL.position.set(-0.27, 0.1, 0.82);
    const eyeR = new THREE.Mesh(eyeGeo, glowWhiteMat);
    eyeR.position.set(0.27, 0.1, 0.82);
    group.add(eyeL, eyeR);

    // Chrome Acoustic Ear Turbines
    const podGeo = trackGeo(new THREE.CylinderGeometry(0.26, 0.26, 0.14, 24));
    const earL = new THREE.Mesh(podGeo, graphiteMat);
    earL.rotation.z = Math.PI / 2;
    earL.position.set(-0.88, 0.04, 0);
    const earR = new THREE.Mesh(podGeo, graphiteMat);
    earR.rotation.z = Math.PI / 2;
    earR.position.set(0.88, 0.04, 0);
    group.add(earL, earR);

    // Intricate Chrome TorusKnot Neural Ring orbiting Head
    const knotGeo = trackGeo(new THREE.TorusKnotGeometry(1.18, 0.038, 96, 14, 2, 3));
    const knot = new THREE.Mesh(knotGeo, chromeMat);
    knot.rotation.x = Math.PI / 2.6;
    knot.scale.setScalar(0.88);
    group.add(knot);
    orbiters.push(knot);

    // Secondary Obsidian Gyro Ring
    const gyroGeo = trackGeo(new THREE.TorusGeometry(1.32, 0.025, 10, 48));
    const gyro = new THREE.Mesh(gyroGeo, obsidianMat);
    gyro.rotation.set(1.1, 0.4, 0);
    group.add(gyro);
    orbiters.push(gyro);
  }

  return {
    group,
    orbiters,
    scanBar,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
