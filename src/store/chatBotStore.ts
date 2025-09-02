import { create } from 'zustand';


type Message = {
  id: number;
  text: string;
  sender: string;
  timestamp: number;
};

type ChatBotStore = {
  isChatOpen: boolean;
  messages: Message[];
  hasInitialMessage: boolean;
  toggleChat: () => void;
  addMessage: (text: string, sender: string) => void;
  setHasInitialMessage: (value: boolean) => void;
};

const useChatBotStore = create<ChatBotStore>((set) => ({
  isChatOpen: false,
  messages: [],
  hasInitialMessage: false,

  toggleChat: () =>
    set((state) => ({ isChatOpen: !state.isChatOpen })),

  addMessage: (text, sender) =>
    set((state) => ({
      messages: [
        ...state.messages,
        {
          id: Date.now(),
          text,
          sender,
          timestamp: Date.now(),
        },
      ],
    })),

  setHasInitialMessage: (value) =>
    set({ hasInitialMessage: value }),
}));


export type { Message };
export default useChatBotStore;