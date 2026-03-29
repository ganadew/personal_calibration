import * as THREE from 'three';
import {
  TART_RADIUS,
  TART_HEIGHT,
  GameState,
  IngredientType,
  INGREDIENT_COLORS,
} from './constants';
import { ObjectFactory } from './ObjectFactory';

export class GameScene {

  container: HTMLElement;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  raycaster: THREE.Raycaster;
  mouse: THREE.Vector2;

  tartBase!: THREE.Mesh;
  tartCream!: THREE.Mesh;

  state: GameState = GameState.IDLE;
  selectedIngredient: IngredientType | null = null;

  placedObjects: THREE.Object3D[] = [];

  getBottomOffset(obj: THREE.Object3D) {
  const box = new THREE.Box3().setFromObject(obj);
  return -box.min.y;
  }

  hoverPoint: THREE.Vector3 | null = null;
  hoverNormal: THREE.Vector3 | null = null;
  hoverTarget: THREE.Object3D | null = null;
  hoverMesh: THREE.Mesh;

  dwellStartTime: number = 0;
  isDwelling: boolean = false;
  lastMousePos: THREE.Vector2 = new THREE.Vector2();

  onStateChange: (state: GameState) => void;
  onDwellProgress: (progress: number) => void;

  constructor(
    container: HTMLElement,
    onStateChange: (state: GameState) => void,
    onDwellProgress: (progress: number) => void
  ) {
    this.container = container;
    this.onStateChange = onStateChange;
    this.onDwellProgress = onDwellProgress;

    this.scene = new THREE.Scene();
    this.scene.background = null;

    this.camera = new THREE.PerspectiveCamera(
      35,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.set(0, 24, 34);
    this.camera.lookAt(0, -4, 0);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = false;
    this.container.appendChild(this.renderer.domElement);

    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();

    // Hover ring 다시 보이게 복구
    const hoverGeo = new THREE.RingGeometry(0.45, 0.62, 48);
    hoverGeo.rotateX(-Math.PI / 2);
    const hoverMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      depthTest: false,
    });
    this.hoverMesh = new THREE.Mesh(hoverGeo, hoverMat);
    this.hoverMesh.visible = false;
    this.scene.add(this.hoverMesh);

    this.setupLighting();
    this.createTart();

    window.addEventListener('resize', this.onWindowResize);
    window.addEventListener('mousemove', this.onMouseMove);
    window.addEventListener('click', this.onClick);

    this.animate();
  }

  setupLighting() {
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.0);
    this.scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.45);
    dirLight.position.set(5, 10, 5);
    dirLight.castShadow = false;
    this.scene.add(dirLight);
  }

  createTart() {
    const tartGroup = new THREE.Group();

    const shape = new THREE.Shape();
    const numFlutes = 26;
    const fluteDepth = 0.08;
    const outerRadius = TART_RADIUS;

    const points = 160;
    for (let i = 0; i <= points; i++) {
      const angle = (i / points) * Math.PI * 2;
      const radius = outerRadius + Math.sin(angle * numFlutes) * fluteDepth;

      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;

      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }

    const holePath = new THREE.Path();
    const holeRadius = TART_RADIUS - 0.4;
    holePath.absarc(0, 0, holeRadius, 0, Math.PI * 2, false);
    shape.holes.push(holePath);

    const extrudeSettings = {
      depth: TART_HEIGHT,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.05,
      bevelThickness: 0.05,
      curveSegments: 64,
    };

    const crustGeo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    crustGeo.rotateX(Math.PI / 2);
    crustGeo.translate(0, TART_HEIGHT, 0);

    const crustMat = new THREE.MeshStandardMaterial({
      color: 0x8b5a2b,
      roughness: 1.0,
      metalness: 0.0,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });

    this.tartBase = new THREE.Mesh(crustGeo, crustMat);
    this.tartBase.castShadow = false;
    this.tartBase.receiveShadow = false;
    tartGroup.add(this.tartBase);

    const bottomGeo = new THREE.CylinderGeometry(holeRadius, holeRadius, 0.2, 64);
    const bottomMat = crustMat.clone();
    const bottom = new THREE.Mesh(bottomGeo, bottomMat);
    bottom.position.y = 0.1;
    bottom.castShadow = false;
    bottom.receiveShadow = false;
    tartGroup.add(bottom);

    const creamGeo = new THREE.CylinderGeometry(
      holeRadius - 0.05,
      holeRadius - 0.05,
      TART_HEIGHT - 0.2,
      64
    );
    const creamMat = new THREE.MeshStandardMaterial({
      color: 0xf5c77a,
      roughness: 0.4,
      metalness: 0.0,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });

    this.tartCream = new THREE.Mesh(creamGeo, creamMat);
    this.tartCream.position.y = TART_HEIGHT / 2;
    this.tartCream.castShadow = false;
    this.tartCream.receiveShadow = false;
    tartGroup.add(this.tartCream);

    this.scene.add(tartGroup);
  }

  setState(newState: GameState) {
    this.state = newState;
    this.onStateChange(newState);
  }

  selectIngredient(type: IngredientType) {
    this.selectedIngredient = type;

    if (
      type >= IngredientType.CREAM_VANILLA &&
      type <= IngredientType.CREAM_BLUEBERRY
    ) {
      this.setState(GameState.CREAM_SELECTED);
    } else if (type === IngredientType.CHOCO_PLATE) {
      this.setState(GameState.COMPLETE);
    } else {
      this.setState(GameState.INGREDIENT_SELECTED);
    }
  }

  placeIngredient() {
  if (!this.hoverPoint || !this.hoverNormal || this.selectedIngredient === null) return;

  let obj: THREE.Object3D | null = null;
  const finalPosition = this.hoverPoint.clone();
  const finalNormal = new THREE.Vector3(0, 1, 0);

  if (this.state === GameState.CREAM_SELECTED) {
    const color = INGREDIENT_COLORS[this.selectedIngredient];
    obj = ObjectFactory.createCreamSwirl(color);
    obj.userData.type = 'cream';

    const bottomOffset = this.getBottomOffset(obj);

    finalPosition.y = TART_HEIGHT + bottomOffset + 0.02;

    const isOverlapping = this.placedObjects.some((placedObj) => {
      if (placedObj.userData.type === 'cream') {
        const dist = new THREE.Vector2(
          placedObj.position.x,
          placedObj.position.z
        ).distanceTo(new THREE.Vector2(finalPosition.x, finalPosition.z));
        return dist < 0.5;
      }
      return false;
    });

    if (isOverlapping) return;
  } else if (this.state === GameState.INGREDIENT_SELECTED) {
    switch (this.selectedIngredient) {
      case IngredientType.STRAWBERRY:
        obj = ObjectFactory.createStrawberry();
        obj.userData.type = 'fruit';
        break;
      case IngredientType.BLUEBERRY:
        obj = ObjectFactory.createBlueberry();
        obj.userData.type = 'fruit';
        break;
      case IngredientType.MUSCAT:
        obj = ObjectFactory.createMuscat();
        obj.userData.type = 'fruit';
        break;
    }

    if (obj) {
      let nearestCream: THREE.Object3D | null = null;
      let minCreamDist = Infinity;

      this.placedObjects.forEach((placedObj) => {
        if (placedObj.userData.type === 'cream') {
          const dist = new THREE.Vector2(
            placedObj.position.x,
            placedObj.position.z
          ).distanceTo(new THREE.Vector2(finalPosition.x, finalPosition.z));

          if (dist < 0.8 && dist < minCreamDist) {
            minCreamDist = dist;
            nearestCream = placedObj as THREE.Object3D;
          }
        }
      });

      const bottomOffset = this.getBottomOffset(obj);

      if (nearestCream !== null) {
        finalPosition.x = (nearestCream as THREE.Object3D).position.x;
        finalPosition.z = (nearestCream as THREE.Object3D).position.z;

        const creamBox = new THREE.Box3().setFromObject(nearestCream as THREE.Object3D);
        finalPosition.y = creamBox.max.y + bottomOffset + 0.02;
      } else {
        // 타르트 표면 위에 정확히 올라오도록 보정
        finalPosition.y = TART_HEIGHT + bottomOffset + 0.02;
      }

      obj.rotateY(Math.random() * Math.PI * 2);
    }
  }

  if (obj) {
    const quaternion = new THREE.Quaternion();
    quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), finalNormal);
    obj.quaternion.copy(quaternion);

    obj.position.copy(finalPosition);
    obj.castShadow = false;
    obj.receiveShadow = false;

    obj.scale.set(0.1, 0.1, 0.1);
    const targetScale = new THREE.Vector3(1, 1, 1);

    const startTime = performance.now();
    const animateScale = () => {
      const now = performance.now();
      const progress = Math.min((now - startTime) / 300, 1);
      const eased =
        1 +
        2.70158 * Math.pow(progress - 1, 3) +
        1.70158 * Math.pow(progress - 1, 2);

      obj!.scale.copy(targetScale).multiplyScalar(eased);

      if (progress < 1) requestAnimationFrame(animateScale);
    };
    animateScale();

    this.scene.add(obj);
    this.placedObjects.push(obj);
  }
}
  placeChocoPlate(text: string) {
  const plate = ObjectFactory.createChocoPlate(text);

  plate.position.set(0, TART_HEIGHT + 0.95, 0.15);

  plate.lookAt(this.camera.position.x, TART_HEIGHT + 1.0, this.camera.position.z);
  plate.rotateX(-0.06);

  plate.castShadow = false;
  plate.receiveShadow = false;
  plate.userData.type = 'plate';

  this.scene.add(plate);
  this.placedObjects.push(plate);
  this.setState(GameState.COMPLETE);
  }

  onWindowResize = () => {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  };

  onMouseMove = (event: MouseEvent) => {
    this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    const dist = this.mouse.distanceTo(this.lastMousePos);
    if (dist > 0.01) {
      this.lastMousePos.copy(this.mouse);
      this.dwellStartTime = performance.now();
      this.isDwelling = true;
      this.onDwellProgress(0);
    }
  };

  onClick = () => {
    if (
      this.state === GameState.INGREDIENT_SELECTED ||
      this.state === GameState.CREAM_SELECTED
    ) {
      if (this.hoverPoint) {
        this.placeIngredient();
        this.isDwelling = false;
        this.onDwellProgress(0);
      }
    }
  };

  animate = () => {
    requestAnimationFrame(this.animate);

    this.raycaster.setFromCamera(this.mouse, this.camera);

    const intersectables = [this.tartCream, this.tartBase];
    const intersects = this.raycaster.intersectObjects(intersectables, true);

    if (intersects.length > 0) {
      this.hoverPoint = intersects[0].point;
      this.hoverNormal = intersects[0].face?.normal || new THREE.Vector3(0, 1, 0);
      this.hoverTarget = intersects[0].object;

      // hover 링 다시 표시
      this.hoverMesh.visible = true;
      this.hoverMesh.position.copy(this.hoverPoint);
      this.hoverMesh.position.y = TART_HEIGHT + 0.03;

      // 크림/과일 배치용으로 링 크기 약간 크게
      if (this.state === GameState.CREAM_SELECTED) {
        this.hoverMesh.scale.set(1.2, 1.2, 1.2);
      } else {
        this.hoverMesh.scale.set(1.0, 1.0, 1.0);
      }
    } else {
      this.hoverPoint = null;
      this.hoverNormal = null;
      this.hoverTarget = null;
      this.hoverMesh.visible = false;
    }

    if (
      this.isDwelling &&
      this.hoverPoint &&
      (this.state === GameState.INGREDIENT_SELECTED ||
        this.state === GameState.CREAM_SELECTED)
    ) {
      const elapsed = performance.now() - this.dwellStartTime;
      const progress = Math.min(elapsed / 2000, 1);
      this.onDwellProgress(progress);

      if (progress >= 1) {
        this.placeIngredient();
        this.isDwelling = false;
        this.onDwellProgress(0);
      }
    } else if (
      !this.hoverPoint ||
      (this.state !== GameState.INGREDIENT_SELECTED &&
        this.state !== GameState.CREAM_SELECTED)
    ) {
      this.isDwelling = false;
      this.onDwellProgress(0);
    }

    this.renderer.render(this.scene, this.camera);
  };

  dispose() {
    window.removeEventListener('resize', this.onWindowResize);
    window.removeEventListener('mousemove', this.onMouseMove);
    window.removeEventListener('click', this.onClick);
    this.renderer.dispose();
  }

  reset() {
    this.placedObjects.forEach(obj => {
      this.scene.remove(obj);
    });
    this.placedObjects = [];
    this.selectedIngredient = null;
    this.setState(GameState.IDLE);
    this.isDwelling = false;
    this.onDwellProgress(0);
  }
}