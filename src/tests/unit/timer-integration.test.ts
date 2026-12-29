import { beforeEach, describe, expect, it, vi } from 'vitest';
import { completeTimerSession, hasActiveTimerSession, startTimerSession } from '../../backend/api/services/timeTracking/timerIntegrationService';
import { getActiveTimeLog, startTimeTracking, stopTimeTracking } from '../../backend/api/services/timeTracking/timeTrackingService';

vi.mock('../../backend/api/services/timeTracking/timeTrackingService', () => ({
  getActiveTimeLog: vi.fn(),
  startTimeTracking: vi.fn(),
  stopTimeTracking: vi.fn(),
}));

describe('timer integration', () => {
  beforeEach(() => { vi.resetAllMocks(); });

  it('starts a pomodoro session with the supplied context', async () => {
    const log = { id: 'log' } as Awaited<ReturnType<typeof startTimeTracking>>;
    vi.mocked(startTimeTracking).mockResolvedValue(log);
    await expect(startTimerSession({ taskId: 'task', sessionType: 'work' })).resolves.toBe(log);
    expect(startTimeTracking).toHaveBeenCalledWith({
      taskId: 'task', projectId: undefined, description: undefined, sessionType: 'work', timerMode: 'pomodoro',
    });
  });

  it('does not stop a nonexistent session', async () => {
    vi.mocked(getActiveTimeLog).mockResolvedValue(null);
    await expect(completeTimerSession()).resolves.toBeNull();
    await expect(hasActiveTimerSession()).resolves.toBe(false);
    expect(stopTimeTracking).not.toHaveBeenCalled();
  });

  it('stops an active session', async () => {
    const log = { id: 'log' } as Awaited<ReturnType<typeof getActiveTimeLog>>;
    vi.mocked(getActiveTimeLog).mockResolvedValue(log);
    vi.mocked(stopTimeTracking).mockResolvedValue(log!);
    await expect(completeTimerSession()).resolves.toBe(log);
    expect(stopTimeTracking).toHaveBeenCalledOnce();
  });
});
