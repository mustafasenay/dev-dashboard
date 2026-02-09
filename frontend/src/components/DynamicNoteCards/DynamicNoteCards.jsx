import { Col, Card, Input, Button } from 'antd'
import { useState, useEffect } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import confetti from "canvas-confetti";

function DynamicNoteCards() {
  const [newTitle, setNewTitle] = useState("");
  const [editingCard, setEditingCard] = useState(null);
  const [editValue, setEditValue] = useState("");

  const [columns, setColumns] = useState(() => {
    const saved = localStorage.getItem("kanban-columns");
    return saved
      ? JSON.parse(saved)
      : {
        todo: {
          name: "TODO",
          items: [
            { id: "1", title: "Redux öğren" },
            { id: "2", title: "Backend API kur" },
          ],
        },
        inprogress: {
          name: "IN PROGRESS",
          items: [{ id: "3", title: "Kanban Drag Drop yap" }],
        },
        done: {
          name: "DONE",
          items: [{ id: "4", title: "React Vite kuruldu" }],
        },
      };
  });

  useEffect(() => {
    localStorage.setItem("kanban-columns", JSON.stringify(columns));
  }, [columns]);

  const addTodo = () => {
    if (!newTitle.trim()) return;

    const newItem = {
      id: Date.now().toString(),
      title: newTitle,
    };

    setColumns((prev) => ({
      ...prev,
      todo: {
        ...prev.todo,
        items: [newItem, ...prev.todo.items],
      },
    }));
    setNewTitle("");
  }

  const deleteCard = (columnId, itemId) => {
    setColumns((prev) => ({
      ...prev,
      [columnId]: {
        ...prev[columnId],
        items: prev[columnId].items.filter(
          (item) => item.id !== itemId
        ),
      },
    }));
  };

  const startEdit = (columnId, item) => {
    setEditingCard({ columnId, itemId: item.id });
    setEditValue(item.title);
  };

  const saveEdit = () => {
    if (
      !editingCard ||
      !editingCard.columnId ||
      !columns[editingCard.columnId]
    ) {
      setEditingCard(null);
      return;
    }

    setColumns((prev) => ({
      ...prev,
      [editingCard.columnId]: {
        ...prev[editingCard.columnId],
        items: prev[editingCard.columnId].items.map((item) =>
          item.id === editingCard.itemId
            ? { ...item, title: editValue }
            : item
        ),
      },
    }));

    setEditingCard(null);
  };


  const onDragEnd = (result) => {
    const { source, destination } = result;

    if (!destination) return;

    if (source.droppableId === destination.droppableId) {
      const column = columns[source.droppableId];
      const copiedItems = [...column.items];

      const [removed] = copiedItems.splice(source.index, 1);
      copiedItems.splice(destination.index, 0, removed);

      setColumns({
        ...columns,
        [source.droppableId]: {
          ...column,
          items: copiedItems,
        },
      });
    }

    else {
      const sourceColumn = columns[source.droppableId];
      const destColumn = columns[destination.droppableId];

      const sourceItems = [...sourceColumn.items];
      const destItems = [...destColumn.items];

      const [removed] = sourceItems.splice(source.index, 1);
      destItems.splice(destination.index, 0, removed);

      if (destination.droppableId === "done") {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
        });
      }

      setColumns({
        ...columns,
        [source.droppableId]: {
          ...sourceColumn,
          items: sourceItems,
        },
        [destination.droppableId]: {
          ...destColumn,
          items: destItems,
        },
      });
    }
  };
  return (
    <Col span={24} style={{ paddingBottom: '3rem' }}>
      <Card style={{ height: '48rem', backgroundColor: '#0D1B2A', border: '1px solid #0D1B2A', overflowY: 'auto' }}>
        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          <Input placeholder="Yeni görev ekle..." value={newTitle} onChange={(e) => setNewTitle(e.target.value)} onPressEnter={addTodo} />
          <Button type="primary" onClick={addTodo}>
            Ekle
          </Button>
        </div>
        <DragDropContext onDragEnd={onDragEnd}>
          <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: 30, }} >
            {Object.entries(columns).map(([columnId, column]) => (
              <div key={columnId} style={{ width: 300 }}>
                <h3 style={{ textAlign: "center", margin: '0px', padding: '0px', color: '#E0E1DD' }}>{column.name}</h3>

                <Droppable droppableId={columnId}>
                  {(provided) => (
                    <div ref={provided.innerRef} {...provided.droppableProps} style={{ background: "#778DA9", padding: 10, minHeight: 600, borderRadius: 10, overflowY: 'auto' }} >
                      {column.items?.map((item, index) => (
                        <Draggable key={item.id} draggableId={item.id} index={index} >
                          {(provided) => (
                            <div
                              className="kanban-card"
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              style={{
                                position: "relative",
                                padding: 15,
                                marginBottom: 10,
                                background: "#E0E1DD",
                                borderRadius: 8,
                                boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
                                fontWeight: "bold",
                                ...provided.draggableProps.style,
                                color: "#415A77",
                                cursor: "pointer",
                              }}
                            >
                              {editingCard?.itemId === item.id ? (
                                <input
                                  autoFocus
                                  value={editValue}
                                  onChange={(e) => setEditValue(e.target.value)}
                                  onBlur={saveEdit}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter") saveEdit();
                                    if (e.key === "Escape") setEditingCard(null);
                                  }}
                                  style={{
                                    width: "100%",
                                    border: "none",
                                    outline: "none",
                                    background: "transparent",
                                    fontWeight: "bold",
                                    fontStyle: 'italic',
                                    color: "#415A77",
                                  }}
                                />
                              ) : (
                                <div onDoubleClick={() => startEdit(columnId, item)}>
                                  {item.title}
                                </div>
                              )}

                              <span
                                onClick={() => deleteCard(columnId, item.id)}
                                style={{
                                  position: "absolute",
                                  top: 6,
                                  right: 8,
                                  cursor: "pointer",
                                  fontWeight: "bold",
                                  opacity: 0.5,
                                }}
                                onMouseEnter={(e) => (e.target.style.opacity = 1)}
                                onMouseLeave={(e) => (e.target.style.opacity = 0.5)}
                              >
                                ❌
                              </span>
                              <span
                                onClick={() => startEdit(columnId, item)}
                                className="edit-icon"
                              >
                                ✏️
                              </span>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            ))}
          </div>
        </DragDropContext>
      </Card>
    </Col>)
}

export default DynamicNoteCards;

