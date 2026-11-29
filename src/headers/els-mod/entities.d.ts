export {};

declare global {
    namespace ig {
        interface BallLike extends ig.ENTITY.EL_Prism.Splittable<ig.BallLike> {}
    }
    namespace ig.ENTITY {
        interface Combatant {
            hideModeAura?: boolean;
        }

        interface Ball extends ig.ENTITY.EL_Prism.Splittable<Ball> {}

        interface WallBlocker {
            el_glowTimer: number;
        }

        interface BombPanel {
            lastBomb?: sc.BombEntity;
        }
    }
    namespace sc {
        enum WALL_COLL_TYPES {
            BALL_DESTROYER
        }

        namespace CombatProxyEntity {
            interface Data {
                animSheet?: string;
                walkAnims?: ig.ActorEntity.WalkAnims;
            }
        }
        interface CompressedBaseEntity extends ig.ENTITY.EL_Prism.Splittable<CompressedBaseEntity> {}
        interface IceDiskEntity extends ig.ENTITY.EL_Prism.Splittable<IceDiskEntity> {}
        interface BombEntity extends ig.ENTITY.EL_Prism.Splittable<BombEntity> {}
    }
}