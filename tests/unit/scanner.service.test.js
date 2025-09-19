"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const axios_1 = __importDefault(require("axios"));
const fileStorage_1 = require("../../src/core/storage/fileStorage");
const scanner_service_1 = require("../../src/core/scanner/scanner.service");
jest.mock('axios');
const mockedAxios = axios_1.default;
const tmpPkg = path_1.default.join(__dirname, '../mocks/samplePackages.json');
const tmpState = path_1.default.join(__dirname, '../mocks/state.json');
describe('ScannerService', () => {
    beforeEach(() => {
        if (fs_1.default.existsSync(tmpState))
            fs_1.default.unlinkSync(tmpState);
    });
    it('scans new packages and stores state', async () => {
        const mockOsvQueryResult = {
            data: {
                results: [
                    {},
                    {},
                    {
                        "vulns": [
                            {
                                "id": "GHSA-8hc4-vh64-cxmj",
                                "modified": "2024-08-13T19:53:23Z"
                            },
                            {
                                "id": "GHSA-jr5f-v2jv-69x6",
                                "modified": "2025-03-28T14:57:51Z"
                            }
                        ]
                    }
                ]
            }
        };
        mockedAxios.post.mockResolvedValueOnce(mockOsvQueryResult);
        const storage = new fileStorage_1.FileStorage(tmpState);
        const scanner = new scanner_service_1.ScannerService(storage);
        const res = await scanner.scanUpdatedPackages(tmpPkg);
        expect(res.length).toBeGreaterThan(0);
        const state = storage.load();
        expect(Object.keys(state.packages).length).toBeGreaterThan(0);
    });
});
