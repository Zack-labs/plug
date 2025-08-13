
// const { widget } = figma;
// const { useSyncedState, usePropertyMenu, AutoLayout, Text, Input } = widget;

// const STATUS_COLORS = {
//   "Open": "#FFE066",
//   "In Progress": "#99D6FF", 
//   "Closed": "#B3FFB3"
// };

// const u = figma.currentUser ? figma.currentUser.name : "Unknown User";

// function SmartNotesWidget() {
  
//   const [subject, setSubject] = useSyncedState('subject', '');
//   const [description, setDescription] = useSyncedState('description', '');
//   const [status, setStatus] = useSyncedState('status', 'Open');
//   const [user, setUser] = useSyncedState('User', u);
//   const [date, setDate] = useSyncedState('date', '');
//   const [isCreated, setIsCreated] = useSyncedState('isCreated', false);

//   // Create the note after filling inputs
//   const createNote = () => {
//     if (subject.trim()) {
//       setDate(new Date().toLocaleDateString());
//       setIsCreated(true);
//       console.log(`Note created: "${subject}" by ${user}`);
//     }
//   };

//   usePropertyMenu([
//     {
//       itemType: 'dropdown',
//       propertyName: 'status',
//       tooltip: 'Change Status',
//       selectedOption: status,
//       options: [
//         { option: 'Open', label: 'Open' },
//         { option: 'In Progress', label: 'In Progress' },
//         { option: 'Closed', label: 'Closed' }
//       ]
//     }
//   ], ({ propertyName, propertyValue }) => {
//     if (propertyName === 'status') {
//       setStatus(propertyValue);
//       console.log(`Status changed to: ${propertyValue}`);
//     }
//   });

//   // Show input form if note hasn't been created yet
//   if (!isCreated) {
//     return widget.h(AutoLayout, {
//       direction: 'vertical',
//       spacing: 16,
//       padding: 20,
//       cornerRadius: 12,
//       fill: '#FFFFFF',
//       stroke: '#00000D',
//       strokeWidth: 1,
//       width: 320
//     }, [
//       // Header section
//       widget.h(AutoLayout, {
//         key: 'form-header',
//         direction: 'vertical',
//         spacing: 4,
//         width: 'fill-parent'
//       }, [
//         widget.h(Text, { 
//           key: 'form-title',
//           fontSize: 18, 
//           fontWeight: 700,
//           fill: '#1F2937'
//         }, '📝 Create New Note'),
        
//         widget.h(Text, { 
//           key: 'form-subtitle',
//           fontSize: 12, 
//           fill: '#00000D',
//         }, 'Fill in the details to create your note')
//       ]),
      
//       // Input fields section
//       widget.h(AutoLayout, {
//         key: 'input-section',
//         direction: 'vertical',
//         spacing: 12,
//         width: 'fill-parent'
//       }, [
//         // Subject field
//         widget.h(AutoLayout, {
//           key: 'subject-wrapper',
//           direction: 'vertical',
//           spacing: 6,
//           width: 'fill-parent'
//         }, [
//           widget.h(Text, {
//             key: 'subject-label',
//             fontSize: 12,
//             fontWeight: 600,
//             fill: '#00000D'
//           }, 'Subject *'),
          
//           widget.h(Input, {
//             key: 'subject-input-field',
//             value: subject,
//             placeholder: 'Enter note subject...',
//             onTextEditEnd: (e) => setSubject(e.characters),
//             fontSize: 14,
//             width: 'fill-parent',
//             fill: '#00000D',
//             cornerRadius: 6,
//             padding: 12
//           })
//         ]),
        
//         // Description field
//         widget.h(AutoLayout, {
//           key: 'description-wrapper',
//           direction: 'vertical',
//           spacing: 6,
//           width: 'fill-parent'
//         }, [
//           widget.h(Text, {
//             key: 'description-label',
//             fontSize: 12,
//             fontWeight: 600,
//             fill: '#00000D'
//           }, 'Description'),
          
//           widget.h(Input, {
//             key: 'description-input-field',
//             value: description,
//             placeholder: 'Add more details about your note...',
//             onTextEditEnd: (e) => setDescription(e.characters),
//             fontSize: 14,
//             width: 'fill-parent',
//             fill: '#00000D',
//             cornerRadius: 6,
//             padding: 12,
//             inputFrameProps: { minHeight: 70 }
//           })
//         ])
//       ]),

//       // Button section
//       widget.h(AutoLayout, {
//         key: 'create-button-wrapper',
//         direction: 'horizontal',
//         spacing: 8,
//         width: 'fill-parent',
//         horizontalAlignItems: 'end'
//       }, [
//         widget.h(AutoLayout, {
//           key: 'create-button-container',
//           direction: 'horizontal',
//           spacing: 8,
//           padding: { vertical: 10, horizontal: 16 },
//           cornerRadius: 8,
//           fill: subject.trim() ? '#10B981' : '#a5a5a5ff',
//           onClick: createNote,
//           opacity: subject.trim() ? 1 : 0.6
//         }, [
//           widget.h(Text, {
//             key: 'create-note-button',
//             fontSize: 13,
//             fontWeight: 600,
//             fill: subject.trim() ? '#FFFFFF' : '#00000D'
//           }, subject.trim() ? '✨ Create Note' : 'Enter Subject First')
//         ])
//       ])
//     ]);
//   }

//   // Show created note
//   return widget.h(AutoLayout, {
//     direction: 'vertical',
//     spacing: 8,
//     padding: 12,
//     cornerRadius: 8,
//     fill: STATUS_COLORS[status],
//     width: 260
//   }, [
//     widget.h(Text, { 
//       key: 'note-subject-text',
//       fontSize: 16, 
//       fontWeight: 600,
//       width: 'fill-parent',
//       textAutoResize: 'height'
//     }, subject),
    
//     ...(description ? [widget.h(Text, { 
//       key: 'note-description-text',
//       fontSize: 14 
//     }, description)] : []),
    
//     widget.h(Text, { 
//       key: 'note-user-info',
//       fontSize: 12, 
//       opacity: 0.8 
//     }, `User: ${user}`),
    
//     widget.h(Text, { 
//       key: 'note-created-date',
//       fontSize: 12, 
//       opacity: 0.8 
//     }, `Created: ${date}`),
    
//     widget.h(AutoLayout, { 
//       key: 'note-status-pill',
//       direction: 'horizontal',
//       spacing: 6,
//       padding: { vertical: 4, horizontal: 8 },
//       cornerRadius: 12,
//       fill: '#ffffff',
//       stroke: '#000000',
//       strokeWidth: 1
//     }, [
//       widget.h(Text, { 
//         key: 'status-dot',
//         fontSize: 11,
//         fill: '#000000'
//       }, '●'),
      
//       widget.h(Text, { 
//         key: 'status-text',
//         fontSize: 11,
//         fontWeight: 600,
//         fill: '#000000'
//       }, status)
//     ])
//   ]);
// }
// widget.register(SmartNotesWidget);








// const { widget } = figma;
// const { useSyncedState, usePropertyMenu, AutoLayout, Text, Input } = widget;

// const API_BASE = "http://127.0.0.1:8000"; // <-- change if needed




// const STATUS_COLORS = {
//   "Open": "#FFE066",
//   "In Progress": "#99D6FF",
//   "Closed": "#B3FFB3"
// };

// const u = figma.currentUser ? figma.currentUser.name : "Unknown User";

// function SmartNotesWidget() {
//   const [subject, setSubject] = useSyncedState('subject', '');
//   const [description, setDescription] = useSyncedState('description', '');
//   const [status, setStatus] = useSyncedState('status', 'Open');
//   const [user, setUser] = useSyncedState('User', u);
//   const [date, setDate] = useSyncedState('date', '');
//   const [isCreated, setIsCreated] = useSyncedState('isCreated', false);
//   const [taskId, setTaskId] = useSyncedState('taskId', '');

//   // Create the task via FastAPI
//   const createNote = async () => {
//     if (!subject.trim()) return;

//     try {
//       const res = await fetch(`${API_BASE}/tasks`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           subject,
//           description,
//           status,
//           user
//         })
//       });

//       if (!res.ok) throw new Error(`Failed to create task: ${res.statusText}`);
//       const data = await res.json();

//       setTaskId(data.id || data.task_id || ""); // store task ID from API
//       setDate(new Date().toLocaleDateString());
//       setIsCreated(true);

//       console.log(`Task created:`, data);
//     } catch (err) {
//       console.error("Error creating task:", err);
//     }
//   };

//   // Update task status via FastAPI
//   const updateStatus = async (newStatus) => {
//     setStatus(newStatus);

//     if (!taskId) {
//       console.warn("No task ID yet, cannot update status.");
//       return;
//     }

//     try {
//       const res = await fetch(`${API_BASE}/tasks/${taskId}/status`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ status: newStatus })
//       });

//       if (!res.ok) throw new Error(`Failed to update status: ${res.statusText}`);
//       const data = await res.json();

//       console.log(`Status updated:`, data);
//     } catch (err) {
//       console.error("Error updating status:", err);
//     }
//   };

//   usePropertyMenu(
//     [
//       {
//         itemType: 'dropdown',
//         propertyName: 'status',
//         tooltip: 'Change Status',
//         selectedOption: status,
//         options: [
//           { option: 'Open', label: 'Open' },
//           { option: 'In Progress', label: 'In Progress' },
//           { option: 'Closed', label: 'Closed' }
//         ]
//       }
//     ],
//     ({ propertyName, propertyValue }) => {
//       if (propertyName === 'status') {
//         updateStatus(propertyValue);
//       }
//     }
//   );

//   // Form view
//   if (!isCreated) {
//     return widget.h(AutoLayout, {
//       direction: 'vertical',
//       spacing: 16,
//       padding: 20,
//       cornerRadius: 12,
//       fill: '#FFFFFF',
//       stroke: '#00000D',
//       strokeWidth: 1,
//       width: 320
//     }, [
//       widget.h(AutoLayout, { direction: 'vertical', spacing: 4 }, [
//         widget.h(Text, { fontSize: 18, fontWeight: 700, fill: '#1F2937' }, '📝 Create New Note'),
//         widget.h(Text, { fontSize: 12, fill: '#00000D' }, 'Fill in the details to create your note')
//       ]),
//       widget.h(AutoLayout, { direction: 'vertical', spacing: 12 }, [
//         widget.h(AutoLayout, { direction: 'vertical', spacing: 6 }, [
//           widget.h(Text, { fontSize: 12, fontWeight: 600, fill: '#00000D' }, 'Subject *'),
//           widget.h(Input, {
//             value: subject,
//             placeholder: 'Enter note subject...',
//             onTextEditEnd: (e) => setSubject(e.characters),
//             fontSize: 14,
//             width: 'fill-parent',
//             fill: '#00000D',
//             cornerRadius: 6,
//             padding: 12
//           })
//         ]),
//         widget.h(AutoLayout, { direction: 'vertical', spacing: 6 }, [
//           widget.h(Text, { fontSize: 12, fontWeight: 600, fill: '#00000D' }, 'Description'),
//           widget.h(Input, {
//             value: description,
//             placeholder: 'Add more details about your note...',
//             onTextEditEnd: (e) => setDescription(e.characters),
//             fontSize: 14,
//             width: 'fill-parent',
//             fill: '#00000D',
//             cornerRadius: 6,
//             padding: 12,
//             inputFrameProps: { minHeight: 70 }
//           })
//         ])
//       ]),
//       widget.h(AutoLayout, {
//         direction: 'horizontal',
//         spacing: 8,
//         horizontalAlignItems: 'end'
//       }, [
//         widget.h(AutoLayout, {
//           direction: 'horizontal',
//           spacing: 8,
//           padding: { vertical: 10, horizontal: 16 },
//           cornerRadius: 8,
//           fill: subject.trim() ? '#10B981' : '#a5a5a5ff',
//           onClick: createNote,
//           opacity: subject.trim() ? 1 : 0.6
//         }, [
//           widget.h(Text, {
//             fontSize: 13,
//             fontWeight: 600,
//             fill: subject.trim() ? '#FFFFFF' : '#00000D'
//           }, subject.trim() ? '✨ Create Note' : 'Enter Subject First')
//         ])
//       ])
//     ]);
//   }

//   // Created note view
//   return widget.h(AutoLayout, {
//     direction: 'vertical',
//     spacing: 8,
//     padding: 12,
//     cornerRadius: 8,
//     fill: STATUS_COLORS[status],
//     width: 260
//   }, [
//     widget.h(Text, { fontSize: 16, fontWeight: 600, textAutoResize: 'height' }, subject),
//     ...(description ? [widget.h(Text, { fontSize: 14 }, description)] : []),
//     widget.h(Text, { fontSize: 12, opacity: 0.8 }, `User: ${user}`),
//     widget.h(Text, { fontSize: 12, opacity: 0.8 }, `Created: ${date}`),
//     widget.h(AutoLayout, {
//       direction: 'horizontal',
//       spacing: 6,
//       padding: { vertical: 4, horizontal: 8 },
//       cornerRadius: 12,
//       fill: '#ffffff',
//       stroke: '#000000',
//       strokeWidth: 1
//     }, [
//       widget.h(Text, { fontSize: 11, fill: '#000000' }, '●'),
//       widget.h(Text, { fontSize: 11, fontWeight: 600, fill: '#000000' }, status)
//     ])
//   ]);
// }

// widget.register(SmartNotesWidget);






const { widget } = figma;
const { useSyncedState, usePropertyMenu, AutoLayout, Text, Input } = widget;

// Change this to your API endpoint. Keep in mind widgets run in a sandbox —
// if you're calling localhost during development, make sure Figma can reach it (e.g. via tunneling).
const API_BASE = "http://127.0.0.1:8000"; // <-- change if needed

const STATUS_COLORS = {
  Open: "#FFE066",
  "In Progress": "#99D6FF",
  Closed: "#B3FFB3"
};

async function safeFetch(url, options = {}, timeoutMs = 8000) {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const signal = controller ? controller.signal : undefined;
  // avoid using the spread operator for compatibility; use Object.assign instead
  const finalOptions = controller ? Object.assign({}, options, { signal }) : options;

  if (controller) setTimeout(function() { controller.abort(); }, timeoutMs);

  try {
    const res = await fetch(url, finalOptions);
    const text = await res.text();
    // try to parse JSON, but be tolerant if it's not JSON
    let data;
    try {
      data = text ? JSON.parse(text) : {};
    } catch (e) {
      data = { raw: text };
    }

    if (!res.ok) {
      const err = new Error(`Request failed: ${res.status} ${res.statusText}`);
      err.status = res.status;
      err.data = data;
      throw err;
    }

    return data;
  } catch (err) {
    // Normalize fetch / abort errors
    if (err.name === 'AbortError') throw new Error('Request timeout');
    throw err;
  }
}
  const defaultUser = figma.currentUser ? figma.currentUser.name : 'Unknown User';

function SmartNotesWidget() {

  const [subject, setSubject] = useSyncedState('subject', '');
  const [description, setDescription] = useSyncedState('description', '');
  const [status, setStatus] = useSyncedState('status', 'Open');
  const [user, setUser] = useSyncedState('user', defaultUser);
  const [date, setDate] = useSyncedState('date', '');
  const [isCreated, setIsCreated] = useSyncedState('isCreated', false);
  const [taskId, setTaskId] = useSyncedState('taskId', '');
  const [busy, setBusy] = useSyncedState('busy', false);

  // Create the task via API
  const createNote = async () => {
    if (!subject.trim() || busy) return;
    setBusy(true);

    try {
      const payload = { subject: subject.trim(), description: description.trim(), status, user };
      const url = `${API_BASE.replace(/\/$/, '')}/tasks`;

      const data = await safeFetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }, 10000);

      // Accept a few common response shapes
      const id = data.id || data.task_id || data.taskId || data.idString || '';
      setTaskId(id);
      setDate(new Date().toLocaleDateString());
      setIsCreated(true);

      // keep the status local in sync with server if server returned one
      if (data.status) setStatus(data.status);

    } catch (err) {
      // Minimal UI-friendly error handling — we avoid exposing internal stacks in the widget
      console.error('Create note failed:', err);
      // Optionally, you could surface a small in-widget message (not implemented to keep UI compact)
    } finally {
      setBusy(false);
    }
  };

  // Update task status via API (if we have an ID)
  const updateStatus = async (newStatus) => {
    setStatus(newStatus);

    if (!taskId) return;

    try {
      const url = `${API_BASE.replace(/\/$/, '')}/tasks/${encodeURIComponent(taskId)}/status`;
      const data = await safeFetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      }, 8000);

      // keep local status if server confirms a different value
      if (data && data.status && data.status !== newStatus) setStatus(data.status);
    } catch (err) {
      console.error('Update status failed:', err);
    }
  };

  usePropertyMenu(
    [
      {
        itemType: 'dropdown',
        propertyName: 'status',
        tooltip: 'Change Status',
        selectedOption: status,
        options: [
          { option: 'Open', label: 'Open' },
          { option: 'In Progress', label: 'In Progress' },
          { option: 'Closed', label: 'Closed' }
        ]
      }
    ],
    ({ propertyName, propertyValue }) => {
      if (propertyName === 'status') updateStatus(propertyValue);
    }
  );

  // Form view
  if (!isCreated) {
    return widget.h(
      AutoLayout,
      {
        direction: 'vertical',
        spacing: 12,
        padding: 16,
        cornerRadius: 12,
        fill: '#FFFFFF',
        stroke: '#00000D',
        strokeWidth: 1,
        width: 340
      },
      [
        widget.h(
          AutoLayout,
          { direction: 'vertical', spacing: 6 },
          [
            widget.h(Text, { fontSize: 18, fontWeight: 700, fill: '#1F2937' }, '📝 Create New Note'),
            widget.h(Text, { fontSize: 12, fill: '#374151' }, 'Fill in the details to create your note')
          ]
        ),
        widget.h(
          AutoLayout,
          { direction: 'vertical', spacing: 10 },
          [
            widget.h(
              AutoLayout,
              { direction: 'vertical', spacing: 6 },
              [
                widget.h(Text, { fontSize: 12, fontWeight: 600, fill: '#00000D' }, 'Subject *'),
                widget.h(Input, {
                  value: subject,
                  placeholder: 'Enter note subject...',
                  onTextEditEnd: (e) => setSubject(e.characters),
                  fontSize: 14,
                  width: 'fill-parent',
                  fill: '#00000D',
                  cornerRadius: 6,
                  padding: 12
                })
              ]
            ),
            widget.h(
              AutoLayout,
              { direction: 'vertical', spacing: 6 },
              [
                widget.h(Text, { fontSize: 12, fontWeight: 600, fill: '#00000D' }, 'Description'),
                widget.h(Input, {
                  value: description,
                  placeholder: 'Add more details about your note...',
                  onTextEditEnd: (e) => setDescription(e.characters),
                  fontSize: 14,
                  width: 'fill-parent',
                  fill: '#00000D',
                  cornerRadius: 6,
                  padding: 12,
                  inputFrameProps: { minHeight: 70 }
                })
              ]
            )
          ]
        ),
        widget.h(AutoLayout, { direction: 'horizontal', spacing: 8, horizontalAlignItems: 'end' }, [
          widget.h(
            AutoLayout,
            {
              direction: 'horizontal',
              spacing: 8,
              padding: { vertical: 10, horizontal: 16 },
              cornerRadius: 8,
              fill: subject.trim() ? '#10B981' : '#a5a5a5ff',
              onClick: createNote,
              opacity: busy ? 0.6 : subject.trim() ? 1 : 0.6
            },
            [
              widget.h(Text, { fontSize: 13, fontWeight: 600, fill: subject.trim() ? '#FFFFFF' : '#00000D' },
                busy ? 'Creating...' : subject.trim() ? '✨ Create Note' : 'Enter Subject First')
            ]
          )
        ])
      ]
    );
  }

  // Created note view
  return widget.h(
    AutoLayout,
    {
      direction: 'vertical',
      spacing: 8,
      padding: 12,
      cornerRadius: 8,
      fill: STATUS_COLORS[status] || '#FFFFFF',
      width: 320
    },
    [
      widget.h(Text, { fontSize: 16, fontWeight: 600, textAutoResize: 'height' }, subject),
      ...(description ? [widget.h(Text, { fontSize: 14 }, description)] : []),
      widget.h(Text, { fontSize: 12, opacity: 0.8 }, `User: ${user}`),
      widget.h(Text, { fontSize: 12, opacity: 0.8 }, `Created: ${date}`),
      widget.h(
        AutoLayout,
        {
          direction: 'horizontal',
          spacing: 6,
          padding: { vertical: 4, horizontal: 8 },
          cornerRadius: 12,
          fill: '#ffffff',
          stroke: '#000000',
          strokeWidth: 1
        },
        [
          widget.h(Text, { fontSize: 11, fill: '#000000' }, '●'),
          widget.h(Text, { fontSize: 11, fontWeight: 600, fill: '#000000' }, status)
        ]
      )
    ]
  );
}

widget.register(SmartNotesWidget);
