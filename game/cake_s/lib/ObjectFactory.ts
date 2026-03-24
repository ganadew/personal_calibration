import * as THREE from 'three';
import { IngredientType, INGREDIENT_COLORS } from './constants';

export class ObjectFactory {
  static createStrawberry() {
    const group = new THREE.Group();

    const bodyGeo = new THREE.SphereGeometry(0.8, 32, 32);
    const positions = bodyGeo.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      const y = positions.getY(i);
      const scale = 1 + y * 0.2;
      positions.setX(i, positions.getX(i) * scale);
      positions.setZ(i, positions.getZ(i) * scale);
      if (y < 0) positions.setY(i, y * 1.2);
    }
    bodyGeo.computeVertexNormals();

    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0xdd1111,
      roughness: 0.1,
      metalness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });

    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.castShadow = false;
    body.receiveShadow = false;

    const seedGeo = new THREE.CapsuleGeometry(0.02, 0.04, 4, 8);
    const seedMat = new THREE.MeshStandardMaterial({
      color: 0xffcc00,
      roughness: 0.4,
    });
    const seedInstanced = new THREE.InstancedMesh(seedGeo, seedMat, 80);

    const dummy = new THREE.Object3D();
    for (let i = 0; i < 80; i++) {
      const phi = Math.acos(-1 + (2 * i) / 80);
      const theta = Math.sqrt(80 * Math.PI) * phi;

      const x = 0.8 * Math.cos(theta) * Math.sin(phi);
      const y = 0.8 * Math.cos(phi);
      const z = 0.8 * Math.sin(theta) * Math.sin(phi);

      const scale = 1 + y * 0.2;
      const dx = x * scale;
      const dz = z * scale;
      const dy = y < 0 ? y * 1.2 : y;

      dummy.position.set(dx, dy, dz);
      const normal = new THREE.Vector3(dx, dy, dz).normalize();
      dummy.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
      dummy.position.add(normal.multiplyScalar(-0.01));
      dummy.updateMatrix();
      seedInstanced.setMatrixAt(i, dummy.matrix);
    }

    const leavesGroup = new THREE.Group();
    const leafGeo = new THREE.ConeGeometry(0.2, 0.7, 4);
    leafGeo.translate(0, 0.35, 0);
    leafGeo.rotateX(Math.PI / 2);
    const leafMat = new THREE.MeshStandardMaterial({
      color: 0x44aa22,
      roughness: 0.6,
    });

    for (let i = 0; i < 7; i++) {
      const leaf = new THREE.Mesh(leafGeo, leafMat);
      leaf.rotation.y = (i / 7) * Math.PI * 2;
      leaf.rotation.x = -0.1;
      leavesGroup.add(leaf);
    }
    leavesGroup.position.y = 0.75;

    group.add(body, seedInstanced, leavesGroup);
    group.scale.set(0.7, 0.7, 0.7);
    group.userData = { type: 'fruit', ingredient: IngredientType.STRAWBERRY };

    const shadowGeo = new THREE.PlaneGeometry(1.5, 1.5);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
    });
    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.8;
    group.add(shadow);

    return group;
  }

  static createBlueberry() {
    const group = new THREE.Group();

    const bodyGeo = new THREE.SphereGeometry(0.6, 32, 32);
    bodyGeo.scale(1, 0.85, 1);
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0x2233aa,
      roughness: 0.2,
      metalness: 0.1,
      clearcoat: 0.5,
      clearcoatRoughness: 0.2,
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.castShadow = false;
    body.receiveShadow = false;

    const crownGeo = new THREE.CylinderGeometry(0.15, 0.05, 0.1, 5);
    const crownMat = new THREE.MeshStandardMaterial({
      color: 0x111155,
      roughness: 0.8,
    });
    const crown = new THREE.Mesh(crownGeo, crownMat);
    crown.position.y = 0.5;

    const leavesGroup = new THREE.Group();
    const leafGeo = new THREE.SphereGeometry(0.2, 16, 16);
    leafGeo.scale(1, 0.1, 2);
    const leafMat = new THREE.MeshStandardMaterial({
      color: 0x55cc33,
      roughness: 0.5,
    });

    const leaf1 = new THREE.Mesh(leafGeo, leafMat);
    leaf1.position.set(0.3, 0.4, 0);
    leaf1.rotation.set(0.2, 0, -0.4);

    const leaf2 = new THREE.Mesh(leafGeo, leafMat);
    leaf2.position.set(-0.2, 0.4, 0.2);
    leaf2.rotation.set(0.3, 1, 0.5);

    leavesGroup.add(leaf1, leaf2);

    group.add(body, crown, leavesGroup);
    group.userData = { type: 'fruit', ingredient: IngredientType.BLUEBERRY };

    const shadowGeo = new THREE.PlaneGeometry(1.2, 1.2);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
    });
    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.5;
    group.add(shadow);

    return group;
  }

  static createMuscat() {
    const group = new THREE.Group();

    const mat = new THREE.MeshPhysicalMaterial({
      color: 0x99ee44,
      transmission: 0.6,
      opacity: 1,
      transparent: true,
      roughness: 0.1,
      metalness: 0.1,
      ior: 1.5,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });

    const geo = new THREE.SphereGeometry(0.35, 32, 32);
    geo.scale(1, 1.1, 1);

    const positions = [
      [0, 0, 0],
      [0.4, 0.2, 0.2],
      [-0.4, 0.1, -0.1],
      [0.2, -0.3, 0.4],
      [-0.2, -0.2, -0.4],
      [0.1, 0.4, -0.3],
      [-0.3, 0.4, 0.2],
      [0, -0.5, 0],
    ];

    positions.forEach((pos) => {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(pos[0], pos[1], pos[2]);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      group.add(mesh);
    });

    const stemGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.8, 8);
    const stemMat = new THREE.MeshStandardMaterial({
      color: 0x664422,
      roughness: 0.9,
    });
    const stem = new THREE.Mesh(stemGeo, stemMat);
    stem.position.set(0.5, 0.5, 0);
    stem.rotation.z = Math.PI / 4;
    group.add(stem);

    group.scale.set(0.8, 0.8, 0.8);
    group.userData = { type: 'fruit', ingredient: IngredientType.MUSCAT };

    const shadowGeo = new THREE.PlaneGeometry(1.5, 1.5);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
    });
    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.4;
    group.add(shadow);

    return group;
  }

  static createCreamSwirl(color: number) {
    const points = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      const y = t * 1.2;
      const x = (1 - Math.pow(t, 1.5)) * 0.6;
      const ridge = Math.sin(t * Math.PI * 2) * 0.05;
      points.push(new THREE.Vector2(x + ridge, y));
    }

    const geo = new THREE.LatheGeometry(points, 16);
    const positions = geo.attributes.position;

    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const z = positions.getZ(i);

      const angle = y * Math.PI * 1.5;
      const newX = x * Math.cos(angle) - z * Math.sin(angle);
      const newZ = x * Math.sin(angle) + z * Math.cos(angle);

      positions.setX(i, newX);
      positions.setZ(i, newZ);
    }
    geo.computeVertexNormals();

    const mat = new THREE.MeshPhysicalMaterial({
      color,
      roughness: 0.3,
      metalness: 0.0,
      clearcoat: 0.2,
      clearcoatRoughness: 0.3,
      side: THREE.DoubleSide,
      emissive: color === 0xffffff ? 0x222222 : 0x000000,
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.userData = { type: 'cream' };
    mesh.scale.set(0.7, 0.7, 0.7);

    return mesh;
  }

  static createPipingBag(color: number) {
    const group = new THREE.Group();

    const bagGeo = new THREE.CylinderGeometry(0.8, 0.1, 2.5, 32, 16);
    const positions = bagGeo.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const z = positions.getZ(i);

      const angle = Math.atan2(z, x);
      const fold = Math.sin(angle * 6) * 0.05 * (y + 1.25);
      const bulge = Math.sin(((y + 1.25) / 2.5) * Math.PI) * 0.2;

      const radius = Math.sqrt(x * x + z * z) + fold + bulge;
      positions.setX(i, Math.cos(angle) * radius);
      positions.setZ(i, Math.sin(angle) * radius);
    }
    bagGeo.computeVertexNormals();

    const bagMat = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.5,
      metalness: 0.1,
      side: THREE.DoubleSide,
    });

    const bag = new THREE.Mesh(bagGeo, bagMat);
    bag.position.y = 1.25;

    const topGeo = new THREE.CylinderGeometry(0.2, 0.8, 0.8, 16, 8);
    const topPositions = topGeo.attributes.position;
    for (let i = 0; i < topPositions.count; i++) {
      const x = topPositions.getX(i);
      const y = topPositions.getY(i);
      const z = topPositions.getZ(i);

      const angle = Math.atan2(z, x);
      const twist = y * 2;
      const radius = Math.sqrt(x * x + z * z);
      const fold = Math.sin(angle * 8) * 0.05;

      topPositions.setX(i, Math.cos(angle + twist) * (radius + fold));
      topPositions.setZ(i, Math.sin(angle + twist) * (radius + fold));
    }
    topGeo.computeVertexNormals();

    const top = new THREE.Mesh(topGeo, bagMat);
    top.position.y = 2.9;

    const nozzleShape = new THREE.Shape();
    const numPoints = 8;
    for (let i = 0; i < numPoints * 2; i++) {
      const angle = (i / (numPoints * 2)) * Math.PI * 2;
      const radius = i % 2 === 0 ? 0.15 : 0.08;
      if (i === 0) nozzleShape.moveTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
      else nozzleShape.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
    }

    const extrudeSettings = { depth: 0.4, bevelEnabled: false };
    const nozzleGeo = new THREE.ExtrudeGeometry(nozzleShape, extrudeSettings);
    nozzleGeo.rotateX(Math.PI / 2);

    const nozzleMat = new THREE.MeshStandardMaterial({
      color: 0xdddddd,
      metalness: 0.9,
      roughness: 0.2,
    });

    const nozzle = new THREE.Mesh(nozzleGeo, nozzleMat);
    nozzle.position.y = 0;

    group.add(bag, top, nozzle);
    group.position.y = -1.5;

    const wrapper = new THREE.Group();
    wrapper.add(group);
    wrapper.rotation.z = Math.PI / 6;
    wrapper.scale.set(0.6, 0.6, 0.6);

    return wrapper;
  }

  static createChocoPlate(text: string) {
  const group = new THREE.Group();

  // 글씨 기준으로 더 슬림한 초콜릿 판
  const plateWidth = 5.6;
  const plateHeight = 1.6;
  const plateThickness = 0.16;

  const plateGeo = new THREE.BoxGeometry(plateWidth, plateHeight, plateThickness);
  const plateMat = new THREE.MeshStandardMaterial({
    color: INGREDIENT_COLORS[IngredientType.CHOCO_PLATE],
    roughness: 0.35,
    metalness: 0.08,
  });

  const plate = new THREE.Mesh(plateGeo, plateMat);

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(0,0,0,0)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = '900 140px "Pretendard", "Noto Sans KR", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 10); // +10 for visual vertical centering
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;

  const textMat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    side: THREE.DoubleSide,
  });

  // 비율에 맞게 텍스트 면 크기 조정 (1024:256 = 4:1)
  const textPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(5.0, 1.25),
    textMat
  );
  textPlane.position.set(0, 0, plateThickness / 2 + 0.01);

  group.add(plate, textPlane);
  group.userData = { type: 'plate' };

  return group;
}
}