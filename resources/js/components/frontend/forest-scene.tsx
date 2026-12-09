import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useAppearance } from '@/hooks/use-appearance';

type ForestSceneProps = {
    reducedMotion: boolean;
    compact: boolean;
    dark: boolean;
};

type Tree = {
    height: number;
    width: number;
    x: number;
    z: number;
};

type WindStroke = {
    points: [number, number, number][];
};

const FOREST_COLORS = {
    light: {
        atmosphere: '#dbe7dc',
        canopyBack: '#587c62',
        canopyFront: '#183c2a',
        ground: '#132f22',
        sun: '#e4a24e',
        wind: '#a86a3d',
    },
    dark: {
        atmosphere: '#0b1512',
        canopyBack: '#3d624d',
        canopyFront: '#071a13',
        ground: '#06100c',
        sun: '#d9e2c8',
        wind: '#d59558',
    },
} as const;

function WindLine({
    color,
    opacity,
    points,
}: {
    color: string;
    opacity: number;
    points: [number, number, number][];
}) {
    const line = useMemo(() => {
        const geometry = new THREE.BufferGeometry().setFromPoints(
            points.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
        );
        const material = new THREE.LineBasicMaterial({
            color,
            opacity,
            transparent: true,
        });

        return new THREE.Line(geometry, material);
    }, [color, opacity, points]);

    useEffect(() => {
        return () => {
            line.geometry.dispose();
            line.material.dispose();
        };
    }, [line]);

    return <primitive object={line} />;
}

function createTrees(count: number, seed: number): Tree[] {
    return Array.from({ length: count }, (_, index) => {
        const random = Math.sin((index + 1) * seed) * 0.5 + 0.5;

        return {
            x:
                -8 +
                (index / Math.max(count - 1, 1)) * 16 +
                (random - 0.5) * 0.8,
            z: -1.6 + random * 2.8,
            height: 1.5 + random * 2.8,
            width: 0.45 + random * 0.5,
        };
    });
}

function ForestLayer({
    color,
    opacity,
    trees,
    wind,
}: {
    color: string;
    opacity: number;
    trees: Tree[];
    wind: number;
}) {
    const trunkRef = useRef<THREE.InstancedMesh>(null);
    const canopyRef = useRef<THREE.InstancedMesh>(null);

    useLayoutEffect(() => {
        if (!trunkRef.current || !canopyRef.current) {
            return;
        }

        const matrix = new THREE.Matrix4();
        const position = new THREE.Vector3();
        const rotation = new THREE.Quaternion();
        const scale = new THREE.Vector3();

        trees.forEach((tree, treeIndex) => {
            position.set(tree.x, tree.height * 0.28, tree.z);
            scale.set(tree.width * 0.16, tree.height * 0.58, tree.width * 0.16);
            matrix.compose(position, rotation, scale);
            trunkRef.current?.setMatrixAt(treeIndex, matrix);

            for (let canopyIndex = 0; canopyIndex < 3; canopyIndex += 1) {
                const index = treeIndex * 3 + canopyIndex;
                const canopyHeight = tree.height * (0.52 + canopyIndex * 0.16);
                const canopyWidth = tree.width * (1.28 - canopyIndex * 0.2);

                position.set(
                    tree.x + Math.sin(treeIndex * 1.8) * 0.08,
                    canopyHeight,
                    tree.z - canopyIndex * 0.02,
                );
                scale.set(canopyWidth, tree.height * 0.34, canopyWidth);
                matrix.compose(position, rotation, scale);
                canopyRef.current?.setMatrixAt(index, matrix);
            }
        });

        trunkRef.current.instanceMatrix.needsUpdate = true;
        canopyRef.current.instanceMatrix.needsUpdate = true;
    }, [trees]);

    useFrame(({ clock }) => {
        const time = clock.getElapsedTime();

        if (trunkRef.current) {
            trunkRef.current.rotation.z = Math.sin(time * 0.38 + wind) * 0.012;
        }

        if (canopyRef.current) {
            canopyRef.current.rotation.z = Math.sin(time * 0.52 + wind) * 0.018;
            canopyRef.current.rotation.y = Math.cos(time * 0.22 + wind) * 0.014;
        }
    });

    return (
        <>
            <instancedMesh
                ref={trunkRef}
                args={[undefined, undefined, trees.length]}
                frustumCulled={false}
            >
                <cylinderGeometry args={[0.7, 1, 1, 5]} />
                <meshStandardMaterial
                    color={color}
                    opacity={opacity * 0.72}
                    transparent
                />
            </instancedMesh>
            <instancedMesh
                ref={canopyRef}
                args={[undefined, undefined, trees.length * 3]}
                frustumCulled={false}
            >
                <coneGeometry args={[0.9, 1, 8]} />
                <meshStandardMaterial
                    color={color}
                    opacity={opacity}
                    roughness={1}
                    transparent
                />
            </instancedMesh>
        </>
    );
}

function Sun({ dark }: { dark: boolean }) {
    const colors = dark ? FOREST_COLORS.dark : FOREST_COLORS.light;
    const sunRef = useRef<THREE.Group>(null);

    useFrame(({ clock }) => {
        if (!sunRef.current) {
            return;
        }

        sunRef.current.rotation.z = clock.getElapsedTime() * 0.025;
    });

    return (
        <group ref={sunRef} position={[4.2, 3.5, -4]}>
            <pointLight
                color={colors.sun}
                intensity={dark ? 3 : 2.2}
                distance={12}
                decay={2}
            />
            <mesh>
                <sphereGeometry args={[0.58, 32, 32]} />
                <meshBasicMaterial color={colors.sun} toneMapped={false} />
            </mesh>
            <mesh scale={1.55}>
                <sphereGeometry args={[0.58, 32, 32]} />
                <meshBasicMaterial
                    color={colors.sun}
                    depthWrite={false}
                    opacity={dark ? 0.16 : 0.12}
                    transparent
                />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 4]} scale={[1.9, 0.04, 1]}>
                <planeGeometry args={[1, 1]} />
                <meshBasicMaterial
                    color={colors.sun}
                    depthWrite={false}
                    opacity={0.18}
                    transparent
                />
            </mesh>
        </group>
    );
}

function WindField({
    dark,
    reducedMotion,
}: {
    dark: boolean;
    reducedMotion: boolean;
}) {
    const colors = dark ? FOREST_COLORS.dark : FOREST_COLORS.light;
    const groupRef = useRef<THREE.Group>(null);
    const strokes = useMemo<WindStroke[]>(
        () =>
            Array.from({ length: 6 }, (_, index) => {
                const y = 1.1 + index * 0.58;

                return {
                    points: [
                        [-10, y, 0],
                        [-7, y + 0.18, 0],
                        [-3.5, y - 0.12, 0],
                        [0, y + 0.22, 0],
                        [4.5, y - 0.1, 0],
                        [9, y + 0.16, 0],
                    ],
                };
            }),
        [],
    );

    useFrame(({ clock }) => {
        if (!groupRef.current || reducedMotion) {
            return;
        }

        const time = clock.getElapsedTime();

        groupRef.current.position.x = Math.sin(time * 0.18) * 0.32;
        groupRef.current.position.y = Math.sin(time * 0.23) * 0.08;
        groupRef.current.rotation.z = Math.sin(time * 0.12) * 0.012;
    });

    return (
        <group ref={groupRef}>
            {strokes.map((stroke, index) => (
                <WindLine
                    key={index}
                    points={stroke.points}
                    color={colors.wind}
                    opacity={0.14 + index * 0.018}
                />
            ))}
        </group>
    );
}

function ForestWorld({ compact, dark, reducedMotion }: ForestSceneProps) {
    const colors = dark ? FOREST_COLORS.dark : FOREST_COLORS.light;
    const { camera } = useThree();
    const backTrees = useMemo(
        () => createTrees(compact ? 14 : 26, 1.37),
        [compact],
    );
    const frontTrees = useMemo(
        () => createTrees(compact ? 10 : 18, 3.19),
        [compact],
    );
    const worldRef = useRef<THREE.Group>(null);

    useEffect(() => {
        if (!(camera instanceof THREE.PerspectiveCamera)) {
            return;
        }

        camera.position.set(0, 2.2, 8);
        camera.fov = 42;
        camera.near = 0.1;
        camera.far = 30;
        camera.updateProjectionMatrix();
    }, [camera]);

    useFrame(({ clock }) => {
        if (!worldRef.current || reducedMotion) {
            return;
        }

        const time = clock.getElapsedTime();

        worldRef.current.rotation.y = Math.sin(time * 0.08) * 0.014;
        worldRef.current.position.x = Math.sin(time * 0.11) * 0.035;
    });

    return (
        <>
            <fog attach="fog" args={[colors.atmosphere, 7, 18]} />
            <ambientLight
                color={colors.atmosphere}
                intensity={dark ? 0.65 : 1.1}
            />
            <directionalLight
                color={colors.sun}
                intensity={dark ? 0.55 : 0.8}
                position={[-4, 7, 2]}
            />
            <group ref={worldRef}>
                <Sun dark={dark} />
                <WindField dark={dark} reducedMotion={reducedMotion} />
                <ForestLayer
                    color={colors.canopyBack}
                    opacity={0.28}
                    trees={backTrees}
                    wind={0.4}
                />
                <ForestLayer
                    color={colors.canopyFront}
                    opacity={0.78}
                    trees={frontTrees}
                    wind={1.7}
                />
                <mesh
                    position={[0, -0.12, -0.8]}
                    rotation={[-Math.PI / 2, 0, 0]}
                >
                    <planeGeometry args={[24, 16]} />
                    <meshStandardMaterial color={colors.ground} roughness={1} />
                </mesh>
            </group>
        </>
    );
}

export default function ForestScene() {
    const { resolvedAppearance } = useAppearance();
    const [reducedMotion, setReducedMotion] = useState(false);
    const [compact, setCompact] = useState(false);

    useEffect(() => {
        const reducedMotionQuery = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        );
        const compactQuery = window.matchMedia('(max-width: 767px)');
        const updateQueries = () => {
            setReducedMotion(reducedMotionQuery.matches);
            setCompact(compactQuery.matches);
        };

        updateQueries();
        reducedMotionQuery.addEventListener('change', updateQueries);
        compactQuery.addEventListener('change', updateQueries);

        return () => {
            reducedMotionQuery.removeEventListener('change', updateQueries);
            compactQuery.removeEventListener('change', updateQueries);
        };
    }, []);

    return (
        <div className="forest-webgl" aria-hidden="true">
            <Canvas
                dpr={compact ? [1, 1.25] : [1, 1.75]}
                gl={{
                    alpha: true,
                    antialias: true,
                    powerPreference: 'high-performance',
                }}
                frameloop={reducedMotion ? 'demand' : 'always'}
            >
                <ForestWorld
                    compact={compact}
                    dark={resolvedAppearance === 'dark'}
                    reducedMotion={reducedMotion}
                />
            </Canvas>
        </div>
    );
}
