import { addMeeting, deleteMeeting, editMeeting, getAllMeetings, getMeetingsByWeek } from './meetingService';
import { Meeting } from '../type/meeting.type';

const API = 'https://home-page-api.ryan-brock.com/cleaning-schedule';
const meeting: Meeting = { id: 7, date: '2024-08-12', startTime: '09:00', endTime: '10:00', title: 'Kitchen', person: 'Addie' };

describe('meetingService', () => {
    function respond(status: number, body: unknown = null) {
        return vi.spyOn(window, 'fetch').mockResolvedValue({ status, json: () => Promise.resolve(body) } as Response);
    }

    beforeEach(() => {
        window.__APP_CONFIG__ = { apiKey: 'test-key' };
    });
    afterEach(() => {
        delete window.__APP_CONFIG__;
    });

    it('loads every meeting', async () => {
        const fetch = respond(200, [meeting]);

        expect(await getAllMeetings()).toEqual([meeting]);
        expect(fetch).toHaveBeenCalledWith(API, expect.objectContaining({ method: 'GET', cache: 'no-store' }));
    });

    it('loads one week by its first day', async () => {
        const fetch = respond(200, []);

        await getMeetingsByWeek('2024-08-12');

        expect(fetch.mock.calls[0][0]).toBe(`${API}/week?startDate=2024-08-12`);
    });

    it('does not send the key when only reading', async () => {
        const fetch = respond(200, []);

        await getAllMeetings();
        await getMeetingsByWeek('2024-08-12');

        fetch.mock.calls.forEach(([, options]) => expect(options!.headers).not.toHaveProperty('X-API-Key'));
    });

    [
        { name: 'add', call: addMeeting, url: `${API}/add` },
        { name: 'edit', call: editMeeting, url: `${API}/edit` }
    ].forEach(({ name, call, url }) => {
        it(`sends the meeting and the key to ${name}`, async () => {
            const fetch = respond(200);

            expect(await call(meeting)).toBe(true);

            const [calledUrl, options] = fetch.mock.calls[0];
            expect(calledUrl).toBe(url);
            expect(options!.method).toBe('POST');
            expect(options!.headers).toHaveProperty('X-API-Key', 'test-key');
            expect(JSON.parse(options!.body as string)).toEqual(meeting);
        });

        it(`reports failure when ${name} is turned down`, async () => {
            respond(401);

            expect(await call(meeting)).toBe(false);
        });
    });

    it('deletes by id and passes on the answer', async () => {
        const fetch = respond(200, true);

        expect(await deleteMeeting(7)).toBe(true);
        expect(fetch).toHaveBeenCalledWith(`${API}?id=7`, expect.objectContaining({ method: 'DELETE' }));
    });

    it('sends an empty key when the page has no config', async () => {
        delete window.__APP_CONFIG__;
        const fetch = respond(200);

        await addMeeting(meeting);

        expect(fetch.mock.calls[0][1]!.headers).toHaveProperty('X-API-Key', '');
    });
});
