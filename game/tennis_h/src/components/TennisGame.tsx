import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import girlGlbUrl from '../assets/tennis_girl.glb'
import boyGlbUrl from '../assets/tennis_boy.glb'

const TennisGame: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    const BALL_SPEED = 0.015
    const COURT_WIDTH = 18
    const COURT_LENGTH = 39
    const SINGLES_WIDTH = 13.5
    const SERVICE_LENGTH = 21
    const LINE_WIDTH = 0.15

    const STATES = { TO_USER: 0, WAITING: 1, TO_OPPONENT: 2, OPPONENT_HIT: 3 }
    let currentState = STATES.OPPONENT_HIT

    let progress = 0
    let holdTime = 0
    const HOLD_DURATION = 2000

    const mouse = new THREE.Vector2()
    const raycaster = new THREE.Raycaster()

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x9edbfa)

    const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.set(0, 15, 45)
    camera.lookAt(0, 0, 0)

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    mountRef.current.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xffffff, 1.0))
    const light = new THREE.DirectionalLight(0xffffff, 1.2)
    light.position.set(10, 20, 10)
    scene.add(light)

    // ===== 바닥 =====
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(100, 100),
      new THREE.MeshStandardMaterial({ color: 0x89cf93 })
    )
    floor.rotation.x = -Math.PI / 2
    scene.add(floor)

    const court = new THREE.Mesh(
      new THREE.PlaneGeometry(COURT_WIDTH, COURT_LENGTH),
      new THREE.MeshStandardMaterial({ color: 0x2573be })
    )
    court.rotation.x = -Math.PI / 2
    court.position.y = 0.01
    scene.add(court)

    // ===== 라인 =====
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xffffff })
    const createLine = (w: number, h: number, x: number, z: number) => {
      const line = new THREE.Mesh(new THREE.PlaneGeometry(w, h), lineMat)
      line.rotation.x = -Math.PI / 2
      line.position.set(x, 0.02, z)
      scene.add(line)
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

    // ===== 네트 =====
    const netGroup = new THREE.Group()
    const netCanvas = document.createElement('canvas')
    netCanvas.width = 512
    netCanvas.height = 128
    const ctx = netCanvas.getContext('2d')

    if (ctx) {
      ctx.strokeStyle = 'rgba(255,255,255,0.8)'
      ctx.lineWidth = 3
      for (let i = 0; i <= 512; i += 12) {
        ctx.beginPath()
        ctx.moveTo(i, 0)
        ctx.lineTo(i, 128)
        ctx.stroke()
      }
      for (let i = 0; i <= 128; i += 12) {
        ctx.beginPath()
        ctx.moveTo(0, i)
        ctx.lineTo(512, i)
        ctx.stroke()
      }
    }

    const netTex = new THREE.CanvasTexture(netCanvas)

    const netMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(COURT_WIDTH + 2, 1.2),
      new THREE.MeshBasicMaterial({ map: netTex, transparent: true, side: THREE.DoubleSide })
    )
    netMesh.position.y = 0.6
    netGroup.add(netMesh)
    scene.add(netGroup)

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
    scene.add(ball)

    // ===== 타겟 =====
    const targetGroup = new THREE.Group()

    const targetRing = new THREE.Mesh(
      new THREE.RingGeometry(1, 1.4, 32),
      new THREE.MeshBasicMaterial({ color: 0x00aaff, side: THREE.DoubleSide })
    )
    targetGroup.add(targetRing)

    // 🔥 수정된 프로그레스 링
    let progressRing = new THREE.Mesh(
      new THREE.RingGeometry(1.6, 1.9, 32, 1, 0, 0),
      new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true })
    )
    targetGroup.add(progressRing)

    targetGroup.visible = false
    scene.add(targetGroup)

    function getArcPoint(start: THREE.Vector3, end: THREE.Vector3, t: number, h = 7) {
      const p = new THREE.Vector3().lerpVectors(start, end, t)
      p.y += Math.sin(t * Math.PI) * h
      return p
    }

    let start = new THREE.Vector3(0, 3, -20)
    let end = new THREE.Vector3(0, 3, 20)

    window.addEventListener('mousemove', (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1
    })

    function animate() {
      requestAnimationFrame(animate)

      if (currentState === STATES.OPPONENT_HIT) {
        start.set(0, 3, -20)
        end.set((Math.random() - 0.5) * 6, 3, 20)
        progress = 0
        currentState = STATES.TO_USER
      }

      if (currentState === STATES.TO_USER) {
        progress += BALL_SPEED
        ball.position.copy(getArcPoint(start, end, progress))

        if (progress >= 1) {
          currentState = STATES.WAITING
          targetGroup.position.copy(end)
          targetGroup.lookAt(camera.position)
          targetGroup.visible = true
        }
      }

      if (currentState === STATES.WAITING) {
        raycaster.setFromCamera(mouse, camera)
        const hit = raycaster.intersectObject(targetRing)

        if (hit.length > 0) {
          holdTime += 16
          const ratio = holdTime / HOLD_DURATION

          // 🔥 핵심: 각도로 채우기
          progressRing.geometry.dispose()
          progressRing.geometry = new THREE.RingGeometry(
            1.6,
            1.9,
            32,
            1,
            0,
            Math.PI * 2 * ratio
          )

          if (ratio >= 1) {
            holdTime = 0
            targetGroup.visible = false

            start.copy(end)
            end.set((Math.random() - 0.5) * 6, 3, -20)

            progress = 0
            currentState = STATES.TO_OPPONENT
          }
        } else {
          holdTime = 0

          progressRing.geometry.dispose()
          progressRing.geometry = new THREE.RingGeometry(1.6, 1.9, 32, 1, 0, 0)
        }
      }

      if (currentState === STATES.TO_OPPONENT) {
        progress += BALL_SPEED
        ball.position.copy(getArcPoint(start, end, progress))

        if (progress >= 1) {
          currentState = STATES.OPPONENT_HIT
        }
      }

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} className="w-full h-screen" />
}

export default TennisGame