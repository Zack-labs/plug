figma.showUI(__html__, { width: 300, height: 380 });

const STATUS_COLORS = {
  "Open": { r: 1, g: 0.9, b: 0.5 },        // yellow
  "In Progress": { r: 0.6, g: 0.85, b: 1 }, // blue
  "Closed": { r: 0.7, g: 1, b: 0.7 }        // green
};

figma.ui.onmessage = async (msg) => {
  if (msg.type === 'create-note') {
    const user = figma.currentUser ? figma.currentUser.name : "Unknown User";
    const date = new Date().toLocaleDateString();

    await figma.loadFontAsync({ family: "Roboto", style: "Regular" });
    await figma.loadFontAsync({ family: "Roboto", style: "Bold" });

    const frame = figma.createFrame();
    frame.name = "Note";
    frame.layoutMode = "VERTICAL";
    frame.counterAxisSizingMode = "FIXED";
    frame.primaryAxisSizingMode = "AUTO";
    frame.resize(260, frame.height); // Fixed width
    frame.paddingTop = 12;
    frame.paddingBottom = 12;
    frame.paddingLeft = 12;
    frame.paddingRight = 12;
    frame.itemSpacing = 8;
    frame.cornerRadius = 8;
    frame.fills = [{ type: 'SOLID', color: STATUS_COLORS[msg.status] || STATUS_COLORS["Open"] }];

    // Subject
    const subjectText = figma.createText();
    subjectText.fontName = { family: "Roboto", style: "Bold" };
    subjectText.characters = msg.subject || "No Subject";
    subjectText.fontSize = 16;
    subjectText.textAutoResize = "WIDTH_AND_HEIGHT";
    subjectText.resize(236, subjectText.height); // fit inside frame width
    frame.appendChild(subjectText);

    // Optional Description
    if (msg.description && msg.description.trim() !== "") {
      const descText = figma.createText();
      descText.fontName = { family: "Roboto", style: "Regular" };
      descText.characters = msg.description;
      descText.fontSize = 14;
      descText.textAutoResize = "WIDTH_AND_HEIGHT";
      descText.resize(236, descText.height);
      frame.appendChild(descText);
    }

    // Current User
    const userText = figma.createText();
    userText.fontName = { family: "Roboto", style: "Regular" };
    userText.characters = `User: ${user}`;
    userText.fontSize = 12;
    frame.appendChild(userText);

    // Date
    const dateText = figma.createText();
    dateText.fontName = { family: "Roboto", style: "Regular" };
    dateText.characters = `Created: ${date}`;
    dateText.fontSize = 12;
    frame.appendChild(dateText);

    // Status
    const statusText = figma.createText();
    statusText.fontName = { family: "Roboto", style: "Regular" };
    statusText.characters = `Status: ${msg.status}`;
    statusText.fontSize = 12;
    statusText.name = "StatusText"; // so we can find it later
    frame.appendChild(statusText);

    frame.setPluginData("note-id", Date.now().toString()); // unique ID
    frame.setPluginData("is-note", "true");

    figma.currentPage.appendChild(frame);
    frame.x = figma.viewport.center.x;
    frame.y = figma.viewport.center.y;

    figma.closePlugin("Note created!");
  }

  if (msg.type === 'update-status') {
    const selection = figma.currentPage.selection[0];
    if (selection && selection.getPluginData("is-note") === "true") {
      await figma.loadFontAsync({ family: "Roboto", style: "Regular" });

      // Update background color
      selection.fills = [{ type: 'SOLID', color: STATUS_COLORS[msg.status] || STATUS_COLORS["Open"] }];

      // Update status text
      const statusNode = selection.findOne(n => n.name === "StatusText");
      if (statusNode && statusNode.type === "TEXT") {
        statusNode.characters = `Status: ${msg.status}`;
      }

      figma.closePlugin("Status updated!");
    } else {
      figma.closePlugin("Select a note to update status.");
    }
  }
};
