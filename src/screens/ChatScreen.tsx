const [conversationId, setConversationId] = useState<string | null>(null);
const [messages, setMessages] = useState<Message[]>([]);

useEffect(() => {
  const initConversation = async () => {
    const res = await api.post("/conversations/start");
    setConversationId(res.data.id);

    const history = await api.get(
      `/conversations/${res.data.id}/messages`
    );

    setMessages(history.data);
  };

  initConversation();
}, []);

const sendMessage = async () => {
  if (!input.trim() || !conversationId) return;

    setIsTyping(true);

  const response = await api.post("/chat", {
    conversationId,
    message: input,
  });

  setIsTyping(false);

  setMessages((prev) => [
    ...prev,
    { id: Date.now().toString(), content: input, sender: "user" },
    {
      id: Date.now().toString() + "_ai",
      content: response.data.reply,
      sender: "assistant",
    },
  ]);
};

const [isTyping, setIsTyping] = useState(false);


const renderItem = ({ item }: { item: Message }) => (
  <View
    className={`px-4 my-2 ${
      item.sender === "user"
        ? "items-end"
        : "items-start"
    }`}
  >
    <View
      className={`px-5 py-3 rounded-3xl max-w-[80%] shadow-sm ${
        item.sender === "user"
          ? "bg-blue-500 rounded-br-none"
          : "bg-gray-200 rounded-bl-none"
      }`}
    >
      <Text
        className={
          item.sender === "user"
            ? "text-white text-base"
            : "text-black text-base"
        }
      >
        {item.content}
      </Text>
    </View>
  </View>
);
{isTyping && (
  <View className="px-4 mb-2">
    <View className="bg-gray-200 px-5 py-3 rounded-3xl w-20">
      <Text className="text-gray-500">...</Text>
    </View>
  </View>
)}
