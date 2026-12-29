export interface DriveItem {
  id: string;
  label: string;
  type: 'folder' | 'pdf' | 'video';
  url: string;
  group: string;
  note?: string;
}

export const DRIVE_LIBRARY: DriveItem[] = [
  // Root & Official BPSC Question Papers
  {
    id: 'drv_root',
    group: 'BPSC Question Papers & Root',
    label: 'Open Main Study Folder (All Notes)',
    type: 'folder',
    url: 'https://drive.google.com/drive/folders/1pctFiaRy96RcBePgyyA57tAjq55e6nEm',
    note: 'Complete Drive study library',
  },
  {
    id: 'drv_bpsc_qp',
    group: 'BPSC Question Papers & Root',
    label: 'BPSC Question Paper Folder',
    type: 'folder',
    url: 'https://drive.google.com/drive/folders/1RoXVcjJyI68m-hOyiHUIDU0YKr1BxcA4',
    note: 'Official TRE 1 / 2 / 3 CS PDFs',
  },
  {
    id: 'drv_qp_1',
    group: 'BPSC Question Papers & Root',
    label: 'BPSC-2-Computer-Science.pdf',
    type: 'pdf',
    url: 'https://drive.google.com/file/d/1X2bz6TJrXxlPtUQWxGxy2VCr6dxUE_z9/view',
  },
  {
    id: 'drv_qp_2',
    group: 'BPSC Question Papers & Root',
    label: 'BPSC Class 11-12 Computer Science Paper',
    type: 'pdf',
    url: 'https://drive.google.com/file/d/1WE_ZRhRrBfhFYs48_qKz0G29SMys7S54/view',
  },
  {
    id: 'drv_qp_3',
    group: 'BPSC Question Papers & Root',
    label: 'BPSC2 2023 CS Question Paper',
    type: 'pdf',
    url: 'https://drive.google.com/file/d/1BkdXGUyv0W_Pbes3acnmwzrO3ZsWVhhr/view',
  },
  {
    id: 'drv_qp_4',
    group: 'BPSC Question Papers & Root',
    label: 'Tre3.pdf (BPSC TRE 3.0)',
    type: 'pdf',
    url: 'https://drive.google.com/file/d/1ie1MF7VYb_Xr0XkJDv00ub1N-2voklmE/view',
  },

  // GK GS
  {
    id: 'drv_gkgs_root',
    group: 'GK & GS (Hindi / English)',
    label: 'GK GS Main Folder',
    type: 'folder',
    url: 'https://drive.google.com/drive/folders/1BLAGqFJx4uNSn6Z4cJ5MQCTk_E2B-A2O',
    note: 'All 7 GK/GS subjects',
  },
  {
    id: 'drv_polity',
    group: 'GK & GS (Hindi / English)',
    label: 'Polity (राजव्यवस्था)',
    type: 'folder',
    url: 'https://drive.google.com/drive/folders/1RWigVNhK2jhrHYvlr7BR3MZxL4rY0nLK',
  },
  {
    id: 'drv_history',
    group: 'GK & GS (Hindi / English)',
    label: 'History (इतिहास)',
    type: 'folder',
    url: 'https://drive.google.com/drive/folders/12eOWL7fOIpkLF5jIjAibAmkaCJIhIz8z',
  },
  {
    id: 'drv_geo',
    group: 'GK & GS (Hindi / English)',
    label: 'Geography (भूगोल)',
    type: 'folder',
    url: 'https://drive.google.com/drive/folders/1dfLptToxUI721QWbrTPiPgUYc-pHDrM8',
  },
  {
    id: 'drv_science',
    group: 'GK & GS (Hindi / English)',
    label: 'Science (विज्ञान)',
    type: 'folder',
    url: 'https://drive.google.com/drive/folders/1KzafAHjG_nJoDb9MK0b71E9QjSCxM9uV',
  },
  {
    id: 'drv_maths',
    group: 'GK & GS (Hindi / English)',
    label: 'Maths (गणित)',
    type: 'folder',
    url: 'https://drive.google.com/drive/folders/1FCVPicnGFrXm3CcjF942TeacErSwhn92',
  },
  {
    id: 'drv_reasoning',
    group: 'GK & GS (Hindi / English)',
    label: 'Reasoning (तर्कशक्ति)',
    type: 'folder',
    url: 'https://drive.google.com/drive/folders/1o7sonxoytvxWDbv4US56d5UW1O-3YEei',
  },
  {
    id: 'drv_gk',
    group: 'GK & GS (Hindi / English)',
    label: 'GK (सामान्य ज्ञान)',
    type: 'folder',
    url: 'https://drive.google.com/drive/folders/1j7HRbljQc6ggXakGNmlOhXkLKsmeIReF',
  },

  // CS Books & Coaching PDFs
  {
    id: 'drv_pw_os',
    group: 'CS Books & Coaching PDFs',
    label: 'OS — Sanchit Jain (PW Notes)',
    type: 'pdf',
    url: 'https://drive.google.com/file/d/1inXbYxLJq6hdI2j363y9CkbSWxVKjFU-/view',
    note: '10.8 MB PDF',
  },
  {
    id: 'drv_algo',
    group: 'CS Books & Coaching PDFs',
    label: 'AlgorithmAnalysis_1.pdf (STET)',
    type: 'pdf',
    url: 'https://drive.google.com/file/d/1Fb94-DsrzwMqbR0vdLgI7soU2QClIuZC/view',
    note: '3.0 MB PDF',
  },
  {
    id: 'drv_python',
    group: 'CS Books & Coaching PDFs',
    label: 'Learning Python by Mark Lutz.pdf',
    type: 'pdf',
    url: 'https://drive.google.com/file/d/1UA90V8Gz4-rDwWdODoGqJjM-XETyAMbd/view',
    note: '7.4 MB PDF',
  },
  {
    id: 'drv_it402',
    group: 'CS Books & Coaching PDFs',
    label: 'IT 402 (Class IX & X Part A & B)',
    type: 'folder',
    url: 'https://drive.google.com/drive/folders/12PB_IaNziIM4zcSU4pQHVMXsRxjN9vKS',
  },
  {
    id: 'drv_ignou',
    group: 'CS Books & Coaching PDFs',
    label: 'IGNOU CS (AI, C, C++, COA, DAA, Net)',
    type: 'folder',
    url: 'https://drive.google.com/drive/folders/1uMxI1ggcs0pm-GUCn9r6UshtEBTJI7AR',
  },
  {
    id: 'drv_ebooks',
    group: 'CS Books & Coaching PDFs',
    label: 'e-Books (Pdf) — IGNOU MCA Sem I–IV',
    type: 'folder',
    url: 'https://drive.google.com/drive/folders/1yaj3cgdrM_nZdmK9mzG0cbA2rJzGxWXG',
  },

  // Beltron Videos
  {
    id: 'drv_vid_1',
    group: 'Beltron Answer Key Videos',
    label: 'Beltron Answer Key — Upendra.mp4',
    type: 'video',
    url: 'https://drive.google.com/file/d/1tgX32dFLQarLVMOPhq3eQQnNI2-ze4AQ/view',
    note: '168 MB video',
  },
  {
    id: 'drv_vid_2',
    group: 'Beltron Answer Key Videos',
    label: 'Beltron Answer Key — Arjun.mp4',
    type: 'video',
    url: 'https://drive.google.com/file/d/1tYZYqaX_uWJN8xVlxnG81zYsMDj4kpZH/view',
    note: '225 MB video',
  },
];
