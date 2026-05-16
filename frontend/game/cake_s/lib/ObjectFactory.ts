import * as THREE from 'three';
import { IngredientType, INGREDIENT_COLORS } from './constants';

const DECO_ASSETS: Record<number, string> = {
  [IngredientType.STRAWBERRY]:         '/assets/deco_strawberry.png',
  [IngredientType.BLUEBERRY]:          '/assets/blueberry.png',
  [IngredientType.MUSCAT]:             '/assets/deco_grape.png',
  [IngredientType.CREAM_VANILLA]:      '/assets/white_cream.png',
  [IngredientType.CREAM_CHOCO]:        '/assets/brown_cream.png',
  [IngredientType.CREAM_STRAWBERRY]:   '/assets/red_cream.png',
  [IngredientType.CREAM_BLUEBERRY]:    '/assets/yellow_cream.png',
  [IngredientType.CHOCO_PLATE]:        '/assets/HBD_deco.png',
};

export { DECO_ASSETS };

export class ObjectFactory {
  static createDecoSprite(imageUrl: string, width = 1.4, height = 1.4): THREE.Mesh {
    const loader = new THREE.TextureLoader();
    const tex = loader.load(imageUrl, (loaded) => {
      loaded.colorSpace = THREE.SRGBColorSpace;
    });

    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      alphaTest: 0.05,
      side: THREE.DoubleSide,
      depthWrite: false,
      depthTest: false,
    });

    const geo = new THREE.PlaneGeometry(width, height);
    const mesh = new THREE.Mesh(geo, mat);
    return mesh;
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

  static createChocoPlate(imageUrl: string) {
    const group = new THREE.Group();

    const loader = new THREE.TextureLoader();
    const tex = loader.load(imageUrl, (loaded) => {
      loaded.colorSpace = THREE.SRGBColorSpace;
    });

    const planeWidth = 5.6;
    const planeHeight = 5.6 / 4.5;

    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      alphaTest: 0.1,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(planeWidth, planeHeight),
      mat
    );

    plane.userData = { type: 'plate' };
    group.add(plane);
    group.userData = { type: 'plate' };

    return group;
  }
}