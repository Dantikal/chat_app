from django.urls import path
from .views import (
    ConversationListView,
    ConversationCreateView,
    MessageListView,
    MessageCreateView,
    MarkMessagesReadView,
)

urlpatterns = [
    path('conversations/', ConversationListView.as_view(), name='conversation-list'),
    path('conversations/create/', ConversationCreateView.as_view(), name='conversation-create'),
    path('conversations/<int:conversation_id>/messages/', MessageListView.as_view(), name='message-list'),
    path('conversations/<int:conversation_id>/messages/create/', MessageCreateView.as_view(), name='message-create'),
    path('conversations/<int:conversation_id>/read/', MarkMessagesReadView.as_view(), name='mark-read'),
]
