// Safe CrazyGames SDK v3 bridge (works seamlessly on CrazyGames AND standalone/local)

interface CrazyGamesSDK {
  init?: () => Promise<void>;
  game?: {
    gameplayStart?: () => void;
    gameplayStop?: () => void;
    happytime?: () => void;
    loadingStart?: () => void;
    loadingStop?: () => void;
  };
  ad?: {
    requestAd?: (
      type: 'midgame' | 'rewarded',
      callbacks: {
        adStarted?: () => void;
        adFinished?: () => void;
        adError?: (error: unknown) => void;
      }
    ) => void;
  };
}

declare global {
  interface Window {
    CrazyGames?: { SDK?: CrazyGamesSDK };
  }
}

class CrazyGamesBridge {
  private initialized = false;

  public async init() {
    if (this.initialized) return;
    this.initialized = true;
    try {
      await window.CrazyGames?.SDK?.init?.();
      window.CrazyGames?.SDK?.game?.loadingStop?.();
    } catch {
      // Standalone web mode
    }
  }

  public gameplayStart() {
    try {
      window.CrazyGames?.SDK?.game?.gameplayStart?.();
    } catch {
      // noop
    }
  }

  public gameplayStop() {
    try {
      window.CrazyGames?.SDK?.game?.gameplayStop?.();
    } catch {
      // noop
    }
  }

  public happytime() {
    try {
      window.CrazyGames?.SDK?.game?.happytime?.();
    } catch {
      // noop
    }
  }

  public requestRewardedBoost(onReward: () => void, onFallback?: () => void) {
    const adApi = window.CrazyGames?.SDK?.ad;
    if (adApi?.requestAd) {
      try {
        adApi.requestAd('rewarded', {
          adFinished: () => onReward(),
          adError: () => (onFallback ? onFallback() : onReward())
        });
        return;
      } catch {
        // fallback below
      }
    }
    // In local/standalone testing without live ad inventory, grant immediately after brief preview
    onReward();
  }
}

export const crazyGames = new CrazyGamesBridge();
