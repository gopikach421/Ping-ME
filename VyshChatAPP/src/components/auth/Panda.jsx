import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

// Ultra-Low Poly Panda (Performance Optimized)
const PandaCharacter = ({ isPasswordFocused, isLookingCurious, mousePosition }) => {
    const group = useRef();

    // Refs
    const head = useRef();
    const leftEye = useRef();
    const rightEye = useRef();
    const leftHand = useRef();
    const rightHand = useRef();

    useFrame((state) => {
        if (!head.current) return;

        // 1. Idle Breathing (Simplified math)
        const t = state.clock.getElapsedTime();
        head.current.position.y = Math.sin(t * 1) * 0.05;

        // 2. Head Tracking (Clamped for safety)
        let targetX = 0;
        let targetY = 0;

        if (!isPasswordFocused) {
            // Simple normalized coordinates
            targetX = (mousePosition.x / window.innerWidth) * 2 - 1;
            targetY = -(mousePosition.y / window.innerHeight) * 2 + 1;
            targetX = THREE.MathUtils.clamp(targetX, -1, 1);
            targetY = THREE.MathUtils.clamp(targetY, -1, 1);

            head.current.rotation.y = THREE.MathUtils.lerp(head.current.rotation.y, targetX * 0.5, 0.1);
            head.current.rotation.x = THREE.MathUtils.lerp(head.current.rotation.x, targetY * 0.2, 0.1);
        } else {
            head.current.rotation.x = THREE.MathUtils.lerp(head.current.rotation.x, 0.5, 0.1);
            head.current.rotation.y = THREE.MathUtils.lerp(head.current.rotation.y, 0, 0.1);
        }

        // 3. Eye Logic (Scale Only)
        if (isPasswordFocused && !isLookingCurious) {
            leftEye.current.scale.y = THREE.MathUtils.lerp(leftEye.current.scale.y, 0.1, 0.2);
            rightEye.current.scale.y = THREE.MathUtils.lerp(rightEye.current.scale.y, 0.1, 0.2);
            // Hands cover eyes
            if (leftHand.current && rightHand.current) {
                leftHand.current.position.lerp(new THREE.Vector3(-0.35, 0.5, 0.9), 0.1); // Adjusted for new scale
                rightHand.current.position.lerp(new THREE.Vector3(0.35, 0.5, 0.9), 0.1);
            }
        } else {
            leftEye.current.scale.y = THREE.MathUtils.lerp(leftEye.current.scale.y, 1, 0.2);
            rightEye.current.scale.y = THREE.MathUtils.lerp(rightEye.current.scale.y, 1, 0.2);
            // Hands down to body
            if (leftHand.current && rightHand.current) {
                leftHand.current.position.lerp(new THREE.Vector3(-0.7, -0.8, 0.6), 0.1);
                rightHand.current.position.lerp(new THREE.Vector3(0.7, -0.8, 0.6), 0.1);
            }
        }

        // 4. Curious
        const targetRoll = isLookingCurious ? 0.2 : 0;
        const targetScale = isLookingCurious ? 1.2 : 1;
        head.current.rotation.z = THREE.MathUtils.lerp(head.current.rotation.z, targetRoll, 0.1);
        leftEye.current.scale.x = THREE.MathUtils.lerp(leftEye.current.scale.x, targetScale, 0.1);
        rightEye.current.scale.x = THREE.MathUtils.lerp(rightEye.current.scale.x, targetScale, 0.1);
    });

    // Reduced Geometry Complexity (16 segments instead of 32/64)
    return (
        <group ref={group} position={[0, -0.5, 0]}>
            <group ref={head}>
                {/* Face */}
                <mesh position={[0, 0, 0]}>
                    <sphereGeometry args={[1, 24, 24]} />
                    <meshStandardMaterial color="#ffffff" roughness={0.7} metalness={0.1} />
                </mesh>

                {/* Ears */}
                <mesh position={[-0.8, 0.8, -0.2]}>
                    <sphereGeometry args={[0.35, 16, 16]} />
                    <meshStandardMaterial color="#18181b" />
                </mesh>
                <mesh position={[0.8, 0.8, -0.2]}>
                    <sphereGeometry args={[0.35, 16, 16]} />
                    <meshStandardMaterial color="#18181b" />
                </mesh>

                {/* Patches */}
                <mesh position={[-0.35, 0.15, 0.85]} rotation={[0, 0, -0.2]} scale={[0.8, 0.8, 0.2]}>
                    <sphereGeometry args={[0.35, 16, 16]} />
                    <meshStandardMaterial color="#18181b" />
                </mesh>
                <mesh position={[0.35, 0.15, 0.85]} rotation={[0, 0, 0.2]} scale={[0.8, 0.8, 0.2]}>
                    <sphereGeometry args={[0.35, 16, 16]} />
                    <meshStandardMaterial color="#18181b" />
                </mesh>

                {/* Eyes */}
                <group ref={leftEye} position={[-0.35, 0.2, 1.05]}>
                    <mesh scale={[0.12, 0.12, 0.05]}>
                        <sphereGeometry args={[1, 12, 12]} />
                        <meshStandardMaterial color="white" />
                    </mesh>
                    <mesh position={[0, 0, 0.04]} scale={[0.06, 0.06, 0.02]}>
                        <sphereGeometry args={[1, 12, 12]} />
                        <meshStandardMaterial color="black" />
                    </mesh>
                </group>
                <group ref={rightEye} position={[0.35, 0.2, 1.05]}>
                    <mesh scale={[0.12, 0.12, 0.05]}>
                        <sphereGeometry args={[1, 12, 12]} />
                        <meshStandardMaterial color="white" />
                    </mesh>
                    <mesh position={[0, 0, 0.04]} scale={[0.06, 0.06, 0.02]}>
                        <sphereGeometry args={[1, 12, 12]} />
                        <meshStandardMaterial color="black" />
                    </mesh>
                </group>

                {/* Nose */}
                <mesh position={[0, -0.1, 1]} scale={[1, 0.8, 0.5]}>
                    <boxGeometry args={[0.2, 0.15, 0.1]} />
                    <meshStandardMaterial color="#18181b" />
                </mesh>
            </group>

            {/* BODY - New Addition */}
            <mesh position={[0, -1.2, -0.2]} scale={[1.1, 0.9, 0.8]}>
                <sphereGeometry args={[1, 24, 24]} />
                <meshStandardMaterial color="#ffffff" roughness={0.7} metalness={0.1} />
            </mesh>
            {/* Belly Patch equivalent (optional details) */}

            {/* Hands - Adjusted position to connect to body */}
            <mesh ref={leftHand} position={[-0.7, -0.8, 0.6]} rotation={[0, 0, -0.2]}>
                <sphereGeometry args={[0.35, 16, 16]} />
                <meshStandardMaterial color="#18181b" />
            </mesh>

            <mesh ref={rightHand} position={[0.7, -0.8, 0.6]} rotation={[0, 0, 0.2]}>
                <sphereGeometry args={[0.35, 16, 16]} />
                <meshStandardMaterial color="#18181b" />
            </mesh>

            {/* Feet - New Addition for completeness (if visible/peeking) */}
            <mesh position={[-0.5, -1.9, 0.4]} rotation={[0.2, 0, 0]} scale={[1, 0.8, 1.2]}>
                <sphereGeometry args={[0.35, 16, 16]} />
                <meshStandardMaterial color="#18181b" />
            </mesh>
            <mesh position={[0.5, -1.9, 0.4]} rotation={[0.2, 0, 0]} scale={[1, 0.8, 1.2]}>
                <sphereGeometry args={[0.35, 16, 16]} />
                <meshStandardMaterial color="#18181b" />
            </mesh>
        </group>
    );
};

const PandaScene = ({ isPasswordFocused, isLookingCurious }) => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (event) => {
            setMousePosition({
                x: event.clientX,
                y: event.clientY,
            });
        };
        // Throttle slightly or just use rAF logic internally
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <Canvas
            // Force low power mode for stability on bad GPUs
            gl={{
                powerPreference: "low-power",
                antialias: true,
                stencil: false,
                depth: true
            }}
            // Limit resolution to 1x (prevents lag on high DPI screens with bad GPU)
            dpr={[1, 1]}
            camera={{ position: [0, 0, 3.5], fov: 45 }}
            style={{ width: '100%', height: '100%' }}
        >
            <ambientLight intensity={1.5} />
            {/* NO SHADOWS - Expensive */}
            <directionalLight position={[5, 10, 5]} intensity={2} />
            <directionalLight position={[-5, 5, 5]} intensity={1} color="#a855f7" />

            <Float speed={2} rotationIntensity={0.1} floatIntensity={0.1}>
                <PandaCharacter
                    isPasswordFocused={isPasswordFocused}
                    isLookingCurious={isLookingCurious}
                    mousePosition={mousePosition}
                />
            </Float>

            {/* Fake Shadow (Simple Circle Mesh > Expensive ContactShadows calculation) */}
            <mesh position={[0, -2, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[2, 2, 1]}>
                <circleGeometry args={[1, 32]} />
                <meshBasicMaterial color="#000000" opacity={0.3} transparent />
            </mesh>
        </Canvas>
    );
};

export default PandaScene;
