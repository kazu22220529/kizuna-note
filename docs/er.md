# KizunaNote v1 ER設計

## 前提

- 以下は今回の依頼に記載されたテーブル定義・権限ルールに基づく設計です。
- `../kizuna-note-prototype/src/components/` は参照できていません。プロトタイプの仕様は反映していません。
- このファイルは設計書のみです。SQL、Prismaスキーマ、Supabase設定は変更しません。

## ER図

```mermaid
erDiagram
    MEMBERS ||--o{ EVENTS : creates
    MEMBERS ||--o{ ATTENDANCES : answers
    EVENTS ||--o{ ATTENDANCES : receives

    MEMBERS {
        uuid id PK
        uuid auth_user_id UK
        text name
        text child_name
        timestamptz created_at
    }

    EVENTS {
        uuid id PK
        text type
        text title
        date date
        text start_time
        text end_time
        text location
        text notes
        uuid created_by_id FK
        timestamptz created_at
        timestamptz updated_at
    }

    ATTENDANCES {
        uuid id PK
        uuid event_id FK
        uuid member_id FK
        text status
        text comment
        timestamptz updated_at
    }
```

## 制約・値

- `members.auth_user_id` はSupabase AuthのユーザーIDを参照する一意キー（UK）。
- `events.created_by_id` は `members.id` への外部キー（FK）。
- `attendances.event_id` は `events.id` への外部キー（FK）。
- `attendances.member_id` は `members.id` への外部キー（FK）。
- `attendances` の `(event_id, member_id)` には複合UNIQUE制約を設定し、1つのイベントに対して1人につき出欠レコードを1行だけ許可する。
- `attendances.status` の値は `attending`、`absent`、`undecided` の3種類。
- `events.type` の値は `practice`、`match`、`meeting` の3種類。
- Mermaid ER図では複合UNIQUE制約を直接表現していないため、この節の制約を併せて適用する。

## 権限ルール

- スケジュールの登録：ログインしているメンバーなら誰でもできる。
- スケジュールの編集・削除：登録した本人（`created_by_id`）だけができる。
- 出欠の回答：自分の分だけを登録・変更できる。1つのイベントに1人1行。
