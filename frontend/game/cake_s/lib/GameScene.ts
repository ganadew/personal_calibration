import * as THREE from 'three';
import {
  TART_RADIUS,
  TART_HEIGHT,
  GameState,
  IngredientType,
  INGREDIENT_COLORS,
} from './constants';
import { ObjectFactory, DECO_ASSETS } from './ObjectFactory';

// 초코판 Y 기준값 (placeChocoPlate의 position.y와 동일하게 유지)
const CHOCO_PLATE_Y = TART_HEIGHT + 0.95;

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
  onDwellProgress: (progress: number, clientX?: number, clientY?: number) => void;

  /** React에서 시선·마우스 좌표를 매 프레임 주입 (iframe + 아이트래킹) */
  getPointerClient?: () => { x: number; y: number };

  lastClientX = 0;
  lastClientY = 0;
  /** false면 타 위 드웰·클릭 배치 비활성 (2D 배경만 고르는 단계) */
  decoratingInteractionEnabled = true;
  private lastReportedDwell = -1;
  private lastReportCx = -9999;
  private lastReportCy = -9999;

  constructor(
    container: HTMLElement,
    onStateChange: (state: GameState) => void,
    onDwellProgress: (progress: number, clientX?: number, clientY?: number) => void,
    getPointerClient?: () => { x: number; y: number }
  ) {
    this.container = container;
    this.onStateChange = onStateChange;
    this.onDwellProgress = onDwellProgress;
    this.getPointerClient = getPointerClient;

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
    // 입력은 window 리스너로 처리 — 캔버스가 상단 UI(재료 버튼)의 히트 테스트를 가리지 않게 함
    this.renderer.domElement.style.pointerEvents = 'none';
    this.container.appendChild(this.renderer.domElement);

    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();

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

  setDecoratingInteractionEnabled(enabled: boolean) {
    this.decoratingInteractionEnabled = enabled;
    if (!enabled) {
      this.isDwelling = false;
      this.lastReportedDwell = -1;
      this.onDwellProgress(0, this.lastClientX, this.lastClientY);
    }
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

    const imageUrl = DECO_ASSETS[this.selectedIngredient];
    if (!imageUrl) return;

    const finalPosition = this.hoverPoint.clone();

    if (this.state === GameState.CREAM_SELECTED) {
      const n = this.hoverNormal?.clone().normalize() ?? new THREE.Vector3(0, 1, 0);
      finalPosition.copy(this.hoverPoint);
      finalPosition.addScaledVector(n, 0.14);

      const isOverlapping = this.placedObjects.some((placedObj) => {
        if (placedObj.userData.type === 'cream') {
          const dist = new THREE.Vector2(
            placedObj.position.x,
            placedObj.position.z
          ).distanceTo(new THREE.Vector2(finalPosition.x, finalPosition.z));
          return dist < 0.38;
        }
        return false;
      });

      if (isOverlapping) return;

      // 🧁 크림 png 스케일 
      const obj = ObjectFactory.createDecoSprite(imageUrl, 7.0, 3.5);
      obj.userData.type = 'cream';
      obj.position.copy(finalPosition);

      // 초코판 기준 레이어: 크림은 보통 아래
      obj.renderOrder = finalPosition.y < CHOCO_PLATE_Y ? 1 : 10;

      // 카메라를 향해 빌보드
      obj.lookAt(this.camera.position);

      // 팝업 애니메이션
      obj.scale.set(0.1, 0.1, 0.1);
      const startTime = performance.now();
      const animateScale = () => {
        const now = performance.now();
        const progress = Math.min((now - startTime) / 300, 1);
        const eased =
          1 +
          2.70158 * Math.pow(progress - 1, 3) +
          1.70158 * Math.pow(progress - 1, 2);
        obj.scale.setScalar(eased);
        if (progress < 1) requestAnimationFrame(animateScale);
      };
      animateScale();

      this.scene.add(obj);
      this.placedObjects.push(obj);

    } else if (this.state === GameState.INGREDIENT_SELECTED) {
      const n = this.hoverNormal?.clone().normalize() ?? new THREE.Vector3(0, 1, 0);
      finalPosition.copy(this.hoverPoint);
      finalPosition.addScaledVector(n, 0.16);

      // 🍓 과일 png 스케일 
      const obj = ObjectFactory.createDecoSprite(imageUrl, 9.0, 3.5);
      obj.userData.type = 'fruit';
      obj.position.copy(finalPosition);

      // 초코판 기준 레이어
      obj.renderOrder = finalPosition.y < CHOCO_PLATE_Y ? 1 : 10;

      // 카메라를 향해 빌보드
      obj.lookAt(this.camera.position);

      // 팝업 애니메이션
      obj.scale.set(0.1, 0.1, 0.1);
      const startTime = performance.now();
      const animateScale = () => {
        const now = performance.now();
        const progress = Math.min((now - startTime) / 300, 1);
        const eased =
          1 +
          2.70158 * Math.pow(progress - 1, 3) +
          1.70158 * Math.pow(progress - 1, 2);
        obj.scale.setScalar(eased);
        if (progress < 1) requestAnimationFrame(animateScale);
      };
      animateScale();

      this.scene.add(obj);
      this.placedObjects.push(obj);
    }
  }

  placeChocoPlate(imageUrl: string) {
    const plate = ObjectFactory.createChocoPlate(imageUrl);

    plate.scale.set(2, 2.5, 2.5);
    plate.position.set(0, TART_HEIGHT + 0.95, 0.15);
    plate.lookAt(this.camera.position.x, TART_HEIGHT + 1.0, this.camera.position.z);
    plate.rotateX(-0.06);

    plate.castShadow = false;
    plate.receiveShadow = false;
    plate.userData.type = 'plate';

    // 초코판 renderOrder는 중간값(5)으로 고정
    // 과일/크림이 1(뒤) 또는 10(앞)으로 이 값 기준으로 나뉨
    plate.renderOrder = 5;

    this.scene.add(plate);
    this.placedObjects.push(plate);
    this.setState(GameState.COMPLETE);
  }

  onWindowResize = () => {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  };

  applyPointerClient(clientX: number, clientY: number) {
    this.lastClientX = clientX;
    this.lastClientY = clientY;
    this.mouse.x = (clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(clientY / window.innerHeight) * 2 + 1;

    const dist = this.mouse.distanceTo(this.lastMousePos);
    if (dist > 0.025) {
      this.lastMousePos.copy(this.mouse);
      this.dwellStartTime = performance.now();
      this.isDwelling = true;
      this.lastReportedDwell = -1;
      this.onDwellProgress(0, clientX, clientY);
    }
  }

  onClick = () => {
    if (!this.decoratingInteractionEnabled) return;
    if (
      this.state === GameState.INGREDIENT_SELECTED ||
      this.state === GameState.CREAM_SELECTED
    ) {
      if (this.hoverPoint) {
        this.placeIngredient();
        this.isDwelling = false;
        this.lastReportedDwell = -1;
        this.onDwellProgress(0, this.lastClientX, this.lastClientY);
      }
    }
  };

  animate = () => {
    requestAnimationFrame(this.animate);

    if (this.getPointerClient) {
      const p = this.getPointerClient();
      this.applyPointerClient(p.x, p.y);
    }

    this.raycaster.setFromCamera(this.mouse, this.camera);

    const intersectables = [this.tartCream, this.tartBase];
    const intersects = this.raycaster.intersectObjects(intersectables, true);

    if (intersects.length > 0) {
      const hit = intersects[0];
      this.hoverPoint = hit.point;
      if (hit.face) {
        const n = hit.face.normal.clone();
        n.transformDirection(hit.object.matrixWorld);
        this.hoverNormal = n;
      } else {
        this.hoverNormal = new THREE.Vector3(0, 1, 0);
      }
      this.hoverTarget = hit.object;

      this.hoverMesh.visible = true;
      this.hoverMesh.position.copy(this.hoverPoint);
      this.hoverMesh.position.y = TART_HEIGHT + 0.03;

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

    const decorating =
      this.decoratingInteractionEnabled &&
      (this.state === GameState.INGREDIENT_SELECTED ||
        this.state === GameState.CREAM_SELECTED);

    if (this.isDwelling && this.hoverPoint && decorating) {
      const elapsed = performance.now() - this.dwellStartTime;
      const progress = Math.min(elapsed / 2000, 1);
      const cx = this.lastClientX;
      const cy = this.lastClientY;
      const moved =
        Math.abs(cx - this.lastReportCx) > 1.5 ||
        Math.abs(cy - this.lastReportCy) > 1.5;
      if (
        Math.abs(progress - this.lastReportedDwell) > 0.004 ||
        moved ||
        (progress === 0 && this.lastReportedDwell !== 0)
      ) {
        this.onDwellProgress(progress, cx, cy);
        this.lastReportedDwell = progress;
        this.lastReportCx = cx;
        this.lastReportCy = cy;
      }

      if (progress >= 1) {
        this.placeIngredient();
        this.isDwelling = false;
        this.lastReportedDwell = -1;
        this.onDwellProgress(0, cx, cy);
      }
    } else if (!this.hoverPoint || !decorating) {
      this.isDwelling = false;
      if (this.lastReportedDwell !== 0) {
        this.lastReportedDwell = 0;
        this.onDwellProgress(0, this.lastClientX, this.lastClientY);
      }
    }

    // 빌보드: 배치된 PNG 스프라이트들이 항상 카메라를 향하도록 업데이트
    this.placedObjects.forEach((obj) => {
      if (obj.userData.type === 'fruit' || obj.userData.type === 'cream') {
        obj.lookAt(this.camera.position);
      }
    });

    this.renderer.render(this.scene, this.camera);
  };

  dispose() {
    window.removeEventListener('resize', this.onWindowResize);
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
    this.lastReportedDwell = -1;
    this.onDwellProgress(0, this.lastClientX, this.lastClientY);
  }
}