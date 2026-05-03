import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { normalizedGazeToViewportPoint, useGazeCursor } from '../../../../contexts/gaze-cursor-context'
import girlGlbUrl from '../assets/tennis_girl.glb'
import boyGlbUrl from '../assets/tennis_boy.glb'

const TennisGame: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)
  const { normalizedGaze, sendToGazeServer} = useGazeCursor()
  const gazeRef = useRef(normalizedGaze)
  gazeRef.current = normalizedGaze

  const [targetVisible, setTargetVisible] = useState(false)
  const [targetScreenPos, setTargetScreenPos] = useState({ x: 0, y: 0 })
  const [progress, setProgress] = useState(0)
  const cursorPosRef = useRef({ x: -9999, y: -9999 })
  const targetPosRef = useRef({ x: 0, y: 0 })
  targetPosRef.current = targetScreenPos

  const gameRef = useRef({
    state: 'OPPONENT_HIT' as 'TO_USER' | 'WAITING' | 'TO_OPPONENT' | 'OPPONENT_HIT',
    t: 0,
    start: new THREE.Vector3(),
    end: new THREE.Vector3(),
  })

  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const progressValueRef = useRef(0)

  const handleHoverStart = () => {
    if (gameRef.current.state !== 'WAITING') return
    if (progressIntervalRef.current) return

    progressValueRef.current = 0
    const step = 100 / (2000 / 50)

    progressIntervalRef.current = setInterval(() => {
      progressValueRef.current += step
      if (progressValueRef.current >= 100) {
        progressValueRef.current = 100
        clearInterval(progressIntervalRef.current!)
        progressIntervalRef.current = null
        setProgress(100)

        const tp = targetPosRef.current
        const currentGaze = gazeRef.current
        if (currentGaze) {
            sendToGazeServer({
                type: "game_calibration_sample",
                pred_x: currentGaze.x,
                pred_y: currentGaze.y,
                target_x: tp.x / window.innerWidth,   // 픽셀 → 0~1 정규화
                target_y: tp.y / window.innerHeight,
            })
          }
        const g = gameRef.current
        g.start.copy(g.end)
        g.end.set((Math.random() - 0.5) * 6, 3, -20)
        g.t = 0
        g.state = 'TO_OPPONENT'
        setTargetVisible(false)
        setProgress(0)
      } 
      else {
        setProgress(progressValueRef.current)
      }
    }, 50)
  }

  const handleHoverEnd = () => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current)
      progressIntervalRef.current = null
    }
    progressValueRef.current = 0
    setProgress(0)
  }

  useEffect(() => {
    const onMouseMove = (event: MouseEvent) => {
      cursorPosRef.current = { x: event.clientX, y: event.clientY }
    }

    window.addEventListener('mousemove', onMouseMove)
    return () => window.removeEventListener('mousemove', onMouseMove)
  }, [])

  useEffect(() => {
    if (!targetVisible || gameRef.current.state !== 'WAITING') {
      handleHoverEnd()
      return
    }

    const radius = 64
    const tick = window.setInterval(() => {
      const tp = targetPosRef.current
      const dx = cursorPosRef.current.x - tp.x
      const dy = cursorPosRef.current.y - tp.y
      const pointerInside = dx * dx + dy * dy <= radius * radius

      let gazeInside = false
      const g = gazeRef.current
      if (g) {
        const { x: gx, y: gy } = normalizedGazeToViewportPoint(g)
        const dxg = gx - tp.x
        const dyg = gy - tp.y
        gazeInside = dxg * dxg + dyg * dyg <= radius * radius
      }

      if (pointerInside || gazeInside) handleHoverStart()
      else handleHoverEnd()
    }, 33)

    return () => window.clearInterval(tick)
  }, [targetVisible, targetScreenPos.x, targetScreenPos.y])

  useEffect(() => {
    if (!mountRef.current) return

    const BALL_SPEED = 0.008
    const COURT_WIDTH = 18
    const COURT_LENGTH = 39
    const SINGLES_WIDTH = 13.5
    const SERVICE_LENGTH = 21
    const LINE_WIDTH = 0.15

    const scene = new THREE.Scene()
    scene.background = null

    const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.set(0, 15, 45)
    camera.lookAt(0, 0, 0)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.setClearColor(0x000000, 0)
    renderer.domElement.style.pointerEvents = 'none'
    mountRef.current.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xffffff, 3))
    const light = new THREE.DirectionalLight(0xffffff, 2.5)
    light.position.set(10, 20, 10)
    light.castShadow = true
    light.shadow.mapSize.width = 2048
    light.shadow.mapSize.height = 2048
    light.shadow.camera.near = 0.5
    light.shadow.camera.far = 200
    light.shadow.camera.left = -60
    light.shadow.camera.right = 60
    light.shadow.camera.top = 60
    light.shadow.camera.bottom = -60
    scene.add(light)

    // ===== 잔디 =====
    const grassTexture = new THREE.TextureLoader().load('/assets/textures/grass_1.jpg')
    grassTexture.wrapS = THREE.RepeatWrapping
    grassTexture.wrapT = THREE.RepeatWrapping
    grassTexture.repeat.set(10, 10)
    grassTexture.colorSpace = THREE.SRGBColorSpace

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(100, 100),
      new THREE.MeshStandardMaterial({ map: grassTexture, color: 0xffff96, roughness: 1, metalness: 0 })
    )
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -0.05
    floor.receiveShadow = true
    floor.renderOrder = 0
    scene.add(floor)

    // ===== 관중 (renderOrder: 1) =====
    const textureLoader = new THREE.TextureLoader()
    const leftTexture = textureLoader.load('/assets/textures/crown_left.png')
    const rightTexture = textureLoader.load('/assets/textures/crown_right.png')
    leftTexture.colorSpace = THREE.SRGBColorSpace
    rightTexture.colorSpace = THREE.SRGBColorSpace

    const createCrowd = (tex: THREE.Texture, ro: number) => {
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: true,
        depthTest: true,
      })
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(25, 9), mat)
      mesh.renderOrder = ro
      return mesh
    }

    const leftCrowd = createCrowd(leftTexture, 1)
    leftCrowd.position.set(-41, 5, -20)
    scene.add(leftCrowd)

    const rightCrowd = createCrowd(rightTexture, 1)
    rightCrowd.position.set(41, 5, -20)
    scene.add(rightCrowd)

    // ===== 남색 직사각형 (renderOrder: 10 — 관중석 1보다 확실히 앞) =====
    const navyMat = new THREE.MeshStandardMaterial({ color: 0x132f43, roughness: 0.8, metalness: 0.1 })

    const backWallConfig = { w: 50, h: 2, d: 1.5, x: 0, y: 3, z: -26 }
    const backWallGeo = new THREE.BoxGeometry(backWallConfig.w, backWallConfig.h, backWallConfig.d)
    const backWall = new THREE.Mesh(backWallGeo, navyMat)
    backWall.position.set(backWallConfig.x, backWallConfig.y, backWallConfig.z)
    backWall.castShadow = false
    backWall.receiveShadow = true
    backWall.renderOrder = 10
    scene.add(backWall)

    const backWallShadowGeo = new THREE.PlaneGeometry(8, 1.2)
    const backWallShadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000, transparent: true, opacity: 0.22, depthWrite: false,
    })
    const backWallShadow = new THREE.Mesh(backWallShadowGeo, backWallShadowMat)
    backWallShadow.rotation.x = -Math.PI / 2
    backWallShadow.position.set(-26, 0.5, -33.8)
    backWallShadow.renderOrder = 1
    scene.add(backWallShadow)

    const leftWallConfig = { w: 1.5, h: 2, d: 37, x: -33, y: 3, z: -10 }
    const leftSideWallGeo = new THREE.BoxGeometry(leftWallConfig.w, leftWallConfig.h, leftWallConfig.d)
    const leftSideWall = new THREE.Mesh(leftSideWallGeo, navyMat)
    leftSideWall.position.set(leftWallConfig.x, leftWallConfig.y, leftWallConfig.z)
    leftSideWall.castShadow = false
    leftSideWall.receiveShadow = true
    leftSideWall.renderOrder = 10
    scene.add(leftSideWall)

    const leftWallShadowGeo = new THREE.PlaneGeometry(3, leftWallConfig.d)
    const leftWallShadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000, transparent: true, opacity: 0.20, depthWrite: false,
    })
    const leftWallShadow = new THREE.Mesh(leftWallShadowGeo, leftWallShadowMat)
    leftWallShadow.rotation.x = -Math.PI / 2
    leftWallShadow.position.set(leftWallConfig.x + 1.5, 2, -5)
    leftWallShadow.renderOrder = 1
    scene.add(leftWallShadow)

    const rightWallConfig = { w: 1.5, h: 2, d: 37, x: 33, y: 3, z: -10 }
    const rightSideWallGeo = new THREE.BoxGeometry(rightWallConfig.w, rightWallConfig.h, rightWallConfig.d)
    const rightSideWall = new THREE.Mesh(rightSideWallGeo, navyMat)
    rightSideWall.position.set(rightWallConfig.x, rightWallConfig.y, rightWallConfig.z)
    rightSideWall.castShadow = false
    rightSideWall.receiveShadow = true
    rightSideWall.renderOrder = 10
    scene.add(rightSideWall)

    const rightWallShadowGeo = new THREE.PlaneGeometry(3, 10)
    const rightWallShadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000, transparent: true, opacity: 0.20, depthWrite: false,
    })
    const rightWallShadow = new THREE.Mesh(rightWallShadowGeo, rightWallShadowMat)
    rightWallShadow.rotation.x = -Math.PI / 2
    rightWallShadow.position.set(rightWallConfig.x + 0.5, 2, rightWallConfig.z - 18)
    rightWallShadow.renderOrder = 1
    scene.add(rightWallShadow)

    // ===== 네트 그물망 =====
    const createNetTexture = () => {
      const size = 512
      const canvas = document.createElement('canvas')
      canvas.width = size
      canvas.height = size
      const ctx = canvas.getContext('2d')!

      ctx.clearRect(0, 0, size, size)

      const cellW = size / 20
      const cellH = size / 12
      const lineW = 2.5

      ctx.strokeStyle = 'rgba(220, 220, 220, 0.95)'
      ctx.lineWidth = lineW

      for (let row = 0; row <= 12; row++) {
        ctx.beginPath()
        ctx.moveTo(0, row * cellH)
        ctx.lineTo(size, row * cellH)
        ctx.stroke()
      }
      for (let col = 0; col <= 20; col++) {
        ctx.beginPath()
        ctx.moveTo(col * cellW, 0)
        ctx.lineTo(col * cellW, size)
        ctx.stroke()
      }

      const texture = new THREE.CanvasTexture(canvas)
      texture.wrapS = THREE.RepeatWrapping
      texture.wrapT = THREE.RepeatWrapping
      texture.repeat.set(1, 1)
      return texture
    }

    const createNet = () => {
      const netGroup = new THREE.Group()

      const netTexture = createNetTexture()

      const netMat = new THREE.MeshBasicMaterial({
        map: netTexture,
        transparent: true,
        alphaTest: 0.05,
        side: THREE.DoubleSide,
        color: 0xffffff,
      })

      const netGeo = new THREE.PlaneGeometry(COURT_WIDTH, 1.2, 40, 10)
      const pos = netGeo.attributes.position

      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i)
        const sag = Math.cos((x / (COURT_WIDTH / 2)) * Math.PI) * -0.08
        pos.setY(i, pos.getY(i) + sag)
      }

      pos.needsUpdate = true
      netGeo.computeVertexNormals()

      const netMesh = new THREE.Mesh(netGeo, netMat)
      netMesh.position.y = 0.6
      netMesh.renderOrder = 3
      netGroup.add(netMesh)

      const bandGeo = new THREE.BoxGeometry(COURT_WIDTH, 0.08, 0.05, 40, 1, 1)
      const bandPos = bandGeo.attributes.position

      for (let i = 0; i < bandPos.count; i++) {
        const x = bandPos.getX(i)
        const sag = Math.cos((x / (COURT_WIDTH / 2)) * Math.PI) * -0.08
        bandPos.setY(i, bandPos.getY(i) + sag)
      }

      bandPos.needsUpdate = true
      bandGeo.computeVertexNormals()

      const topBand = new THREE.Mesh(
        bandGeo,
        new THREE.MeshStandardMaterial({ color: 0xffffff })
      )
      topBand.position.y = 1.2
      topBand.castShadow = true
      topBand.renderOrder = 3
      netGroup.add(topBand)

      const postMat = new THREE.MeshStandardMaterial({ color: 0x111111 })

      const leftPost = new THREE.Mesh(new THREE.BoxGeometry(0.15, 1.4, 0.15), postMat)
      leftPost.position.set(-COURT_WIDTH / 2, 0.7, 0)
      leftPost.castShadow = true
      leftPost.renderOrder = 3
      netGroup.add(leftPost)

      const rightPost = new THREE.Mesh(new THREE.BoxGeometry(0.15, 1.4, 0.15), postMat)
      rightPost.position.set(COURT_WIDTH / 2, 0.7, 0)
      rightPost.castShadow = true
      rightPost.renderOrder = 3
      netGroup.add(rightPost)

      const shadowGeo = new THREE.PlaneGeometry(COURT_WIDTH, 1.2)
      const shadowMat = new THREE.MeshBasicMaterial({
        color: 0x000000, transparent: true, opacity: 0.18, depthWrite: false,
      })
      const netShadow = new THREE.Mesh(shadowGeo, shadowMat)
      netShadow.rotation.x = -Math.PI / 2
      netShadow.position.set(0, 0.03, 0.3)
      netShadow.renderOrder = 3
      netGroup.add(netShadow)

      return netGroup
    }

    // ===== 테니스 코트 (renderOrder: 3) =====
    const courtGroup = new THREE.Group()
    const courtTexture = new THREE.TextureLoader().load('/assets/textures/tennis_court_2.jpg')
    courtTexture.wrapS = THREE.RepeatWrapping
    courtTexture.wrapT = THREE.RepeatWrapping
    courtTexture.colorSpace = THREE.SRGBColorSpace

    const court = new THREE.Mesh(
      new THREE.PlaneGeometry(COURT_WIDTH, COURT_LENGTH),
      new THREE.MeshStandardMaterial({
        map: courtTexture,
        color: 0x01c7fd,
        roughness: 1,
        metalness: 0
      })
    )
    court.rotation.x = -Math.PI / 2
    court.position.y = 0.01
    court.receiveShadow = true
    court.renderOrder = 3
    courtGroup.add(court)

    const lineMat = new THREE.MeshBasicMaterial({ color: 0xffffff })
    const createLine = (w: number, h: number, x: number, z: number) => {
      const line = new THREE.Mesh(new THREE.PlaneGeometry(w, h), lineMat)
      line.rotation.x = -Math.PI / 2
      line.position.set(x, 0.02, z)
      line.renderOrder = 3
      courtGroup.add(line)
    }
    createLine(COURT_WIDTH + LINE_WIDTH, LINE_WIDTH, 0, COURT_LENGTH / 2)
    createLine(COURT_WIDTH + LINE_WIDTH, LINE_WIDTH, 0, -COURT_LENGTH / 2)
    createLine(LINE_WIDTH, COURT_LENGTH + LINE_WIDTH, COURT_WIDTH / 2, 0)
    createLine(LINE_WIDTH, COURT_LENGTH + LINE_WIDTH, -COURT_WIDTH / 2, 0)
    createLine(LINE_WIDTH, COURT_LENGTH, SINGLES_WIDTH / 2, 0)
    createLine(LINE_WIDTH, COURT_LENGTH, -SINGLES_WIDTH / 2, 0)
    createLine(SINGLES_WIDTH, LINE_WIDTH, 0, SERVICE_LENGTH / 2)
    createLine(SINGLES_WIDTH, LINE_WIDTH, 0, -SERVICE_LENGTH / 2)
    createLine(LINE_WIDTH, SERVICE_LENGTH, 0, 0)
    createLine(LINE_WIDTH, 0.6, 0, COURT_LENGTH / 2 - 0.3)
    createLine(LINE_WIDTH, 0.6, 0, -COURT_LENGTH / 2 + 0.3)
    courtGroup.add(createNet())

    const centerCourt = courtGroup
    scene.add(centerCourt)
    const leftCourt = courtGroup.clone(true)
    leftCourt.position.x = -20
    scene.add(leftCourt)
    const rightCourt = courtGroup.clone(true)
    rightCourt.position.x = 20
    scene.add(rightCourt)

    // ===== 캐릭터 =====
    const userGroup = new THREE.Group()
    userGroup.position.set(0, 0, 20)
    userGroup.rotation.y = Math.PI
    scene.add(userGroup)

    const opponentGroup = new THREE.Group()
    opponentGroup.position.set(0, 0, -20)
    scene.add(opponentGroup)

    const loader = new GLTFLoader()
    const loadModel = (url: string, group: THREE.Group) => {
      loader.load(url, (gltf) => {
        const model = gltf.scene
        model.scale.set(2, 2, 2)
        const box = new THREE.Box3().setFromObject(model)
        const height = box.max.y - box.min.y
        model.position.y = height / 2
        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            child.castShadow = true
            child.receiveShadow = true
          }
        })
        group.add(model)
      })
    }
    loadModel(girlGlbUrl, userGroup)
    loadModel(boyGlbUrl, opponentGroup)

    // ===== 공 =====
    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(0.25),
      new THREE.MeshStandardMaterial({ color: 0xccff00 })
    )
    ball.position.set(0, 3, -20)
    ball.castShadow = true
    scene.add(ball)

    // ===== 3D 좌표 → 화면 좌표 =====
    const toScreenPos = (pos3d: THREE.Vector3) => {
      const v = pos3d.clone().project(camera)
      return {
        x: (v.x * 0.5 + 0.5) * window.innerWidth,
        y: (-v.y * 0.5 + 0.5) * window.innerHeight,
      }
    }

    function getArcPoint(start: THREE.Vector3, end: THREE.Vector3, t: number, h = 7) {
      const p = new THREE.Vector3().lerpVectors(start, end, t)
      p.y += Math.sin(t * Math.PI) * h
      return p
    }

    // ===== 게임 루프 =====
    const g = gameRef.current
    g.state = 'OPPONENT_HIT'
    g.t = 0

    function animate() {
      requestAnimationFrame(animate)

      const g = gameRef.current

      if (g.state === 'OPPONENT_HIT') {
        g.start.set(0, 3, -20)
        g.end.set((Math.random() - 0.5) * 6, 3, 20)
        g.t = 0
        g.state = 'TO_USER'
      }

      if (g.state === 'TO_USER') {
        g.t += BALL_SPEED
        ball.position.copy(getArcPoint(g.start, g.end, Math.min(g.t, 1)))

        if (g.t >= 1) {
          ball.position.copy(g.end)
          g.state = 'WAITING'
          const sp = toScreenPos(ball.position)
          setTargetScreenPos(sp)
          setTargetVisible(true)
        }
      }

      if (g.state === 'WAITING') {
        const sp = toScreenPos(ball.position)
        setTargetScreenPos(sp)
      }

      if (g.state === 'TO_OPPONENT') {
        g.t += BALL_SPEED
        ball.position.copy(getArcPoint(g.start, g.end, Math.min(g.t, 1)))

        if (g.t >= 1) {
          ball.position.copy(g.end)
          g.state = 'OPPONENT_HIT'
        }
      }

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      renderer.dispose()
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current)
    }
  }, [])

  const radius = 40
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (progress / 100) * circumference

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        background: 'linear-gradient(to bottom, #b8dff5 0%, #d6eef8 35%, #e8f6fb 60%, #c8e8d5 100%)',
      }}
    >
      <div ref={mountRef} style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }} />

      {targetVisible && (
        <div
          onMouseEnter={handleHoverStart}
          onMouseLeave={handleHoverEnd}
          onPointerEnter={handleHoverStart}
          onPointerLeave={handleHoverEnd}
          className="relative w-32 h-32 rounded-full flex items-center justify-center cursor-pointer group"
          style={{
            position: 'absolute',
            left: targetScreenPos.x,
            top: targetScreenPos.y,
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'auto',
          }}
        >
          <div className="absolute inset-0 rounded-full border-[2px] border-cyan-400/50 border-dashed animate-[spin_8s_linear_infinite] group-hover:border-cyan-300" />
          <div className="absolute inset-4 rounded-full border-[1.5px] border-cyan-300/60 shadow-[0_0_15px_rgba(34,211,238,0.3)]" />
          <div className="absolute w-full h-[1.5px] bg-cyan-300/60 shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
          <div className="absolute h-full w-[1.5px] bg-cyan-300/60 shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
          <div className="absolute w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_10px_white]" />
          <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
            <circle cx="64" cy="64" r={radius} stroke="rgba(34,211,238,0.15)" strokeWidth="6" fill="none" />
            <circle
              cx="64" cy="64" r={radius}
              stroke="#22d3ee"
              strokeWidth="6"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-75 ease-linear"
              strokeLinecap="round"
              style={{ filter: 'drop-shadow(0 0 6px rgba(34,211,238,0.8))' }}
            />
          </svg>
        </div>
      )}
    </div>
  )
}

export default TennisGame