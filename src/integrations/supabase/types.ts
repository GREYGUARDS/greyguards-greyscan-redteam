export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      app_admins: {
        Row: {
          created_at: string
          email: string
        }
        Insert: {
          created_at?: string
          email: string
        }
        Update: {
          created_at?: string
          email?: string
        }
        Relationships: []
      }
      brand_people: {
        Row: {
          brand_name: string
          created_at: string
          discovered_at: string
          id: string
          person_name: string
          person_role: string
          user_id: string
        }
        Insert: {
          brand_name: string
          created_at?: string
          discovered_at?: string
          id?: string
          person_name: string
          person_role: string
          user_id: string
        }
        Update: {
          brand_name?: string
          created_at?: string
          discovered_at?: string
          id?: string
          person_name?: string
          person_role?: string
          user_id?: string
        }
        Relationships: []
      }
      exercise_artefact_jobs: {
        Row: {
          access_paused: boolean
          artefact: Json | null
          brief: string
          created_at: string
          error_message: string | null
          id: string
          inject_id: string | null
          ip_hash: string
          kind: string
          session_id: string
          status: string
          user_id: string
        }
        Insert: {
          access_paused?: boolean
          artefact?: Json | null
          brief: string
          created_at?: string
          error_message?: string | null
          id?: string
          inject_id?: string | null
          ip_hash: string
          kind: string
          session_id: string
          status?: string
          user_id: string
        }
        Update: {
          access_paused?: boolean
          artefact?: Json | null
          brief?: string
          created_at?: string
          error_message?: string | null
          id?: string
          inject_id?: string | null
          ip_hash?: string
          kind?: string
          session_id?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "exercise_artefact_jobs_inject_id_fkey"
            columns: ["inject_id"]
            isOneToOne: false
            referencedRelation: "exercise_injects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exercise_artefact_jobs_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "exercise_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      exercise_injects: {
        Row: {
          artefact: Json | null
          content: string
          created_at: string | null
          created_by: string
          id: string
          inject_type: string
          is_aggressive: boolean | null
          is_sent: boolean | null
          narrative_category: string | null
          phase: string | null
          queue_position: number | null
          reach: number | null
          sent_at: string | null
          sentiment: string | null
          session_id: string
          source: string
          timestamp_offset: number
          video_storage_path: string | null
        }
        Insert: {
          artefact?: Json | null
          content: string
          created_at?: string | null
          created_by?: string
          id?: string
          inject_type: string
          is_aggressive?: boolean | null
          is_sent?: boolean | null
          narrative_category?: string | null
          phase?: string | null
          queue_position?: number | null
          reach?: number | null
          sent_at?: string | null
          sentiment?: string | null
          session_id: string
          source: string
          timestamp_offset?: number
          video_storage_path?: string | null
        }
        Update: {
          artefact?: Json | null
          content?: string
          created_at?: string | null
          created_by?: string
          id?: string
          inject_type?: string
          is_aggressive?: boolean | null
          is_sent?: boolean | null
          narrative_category?: string | null
          phase?: string | null
          queue_position?: number | null
          reach?: number | null
          sent_at?: string | null
          sentiment?: string | null
          session_id?: string
          source?: string
          timestamp_offset?: number
          video_storage_path?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "exercise_injects_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "exercise_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      exercise_photo_jobs: {
        Row: {
          access_paused: boolean
          caption: string
          created_at: string
          error_message: string | null
          id: string
          inject_id: string | null
          ip_hash: string
          prompt: string
          session_id: string
          status: string
          storage_path: string | null
          subject: string
          user_id: string
          uses_real_board_members: boolean
        }
        Insert: {
          access_paused?: boolean
          caption?: string
          created_at?: string
          error_message?: string | null
          id?: string
          inject_id?: string | null
          ip_hash: string
          prompt: string
          session_id: string
          status?: string
          storage_path?: string | null
          subject: string
          user_id: string
          uses_real_board_members?: boolean
        }
        Update: {
          access_paused?: boolean
          caption?: string
          created_at?: string
          error_message?: string | null
          id?: string
          inject_id?: string | null
          ip_hash?: string
          prompt?: string
          session_id?: string
          status?: string
          storage_path?: string | null
          subject?: string
          user_id?: string
          uses_real_board_members?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "exercise_photo_jobs_inject_id_fkey"
            columns: ["inject_id"]
            isOneToOne: false
            referencedRelation: "exercise_injects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exercise_photo_jobs_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "exercise_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      exercise_responses: {
        Row: {
          created_at: string | null
          custom_response: string | null
          effectiveness: number
          id: string
          inject_id: string
          response_label: string
          response_time_seconds: number
          response_type: string
          session_id: string
          team_id: string
          was_correct: boolean
        }
        Insert: {
          created_at?: string | null
          custom_response?: string | null
          effectiveness: number
          id?: string
          inject_id: string
          response_label: string
          response_time_seconds: number
          response_type: string
          session_id: string
          team_id: string
          was_correct: boolean
        }
        Update: {
          created_at?: string | null
          custom_response?: string | null
          effectiveness?: number
          id?: string
          inject_id?: string
          response_label?: string
          response_time_seconds?: number
          response_type?: string
          session_id?: string
          team_id?: string
          was_correct?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "exercise_responses_inject_id_fkey"
            columns: ["inject_id"]
            isOneToOne: false
            referencedRelation: "exercise_injects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exercise_responses_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "exercise_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exercise_responses_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "exercise_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      exercise_room_transcripts: {
        Row: {
          created_at: string
          id: string
          session_id: string
          team_id: string
          transcript: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          session_id: string
          team_id: string
          transcript: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          session_id?: string
          team_id?: string
          transcript?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "exercise_room_transcripts_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "exercise_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exercise_room_transcripts_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "exercise_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      exercise_sessions: {
        Row: {
          blue_team_score: Json | null
          board_approval_recorded_at: string | null
          board_approval_recorded_by: string | null
          board_speech_approval_at: string | null
          board_speech_approval_by: string | null
          board_synthetic_speech_approved: boolean
          brand_name: string
          completed_at: string | null
          created_at: string
          created_by_user_id: string | null
          decision_log: Json
          duration: number
          forward_read_agreed_at: string | null
          forward_read_agreed_by: string | null
          forward_read_paused_at: string | null
          forward_read_version: string
          freeze_prompt: string | null
          id: string
          opened_at: string | null
          pre_brief: string | null
          preparation_config: Json
          preparation_notes: string
          real_board_members_approved: boolean
          red_team_score: Json | null
          room_audio_enabled: boolean
          scenario_narrative: string | null
          scenario_title: string | null
          session_code: string
          session_label: string | null
          started_at: string | null
          status: string
          team_mode: string
        }
        Insert: {
          blue_team_score?: Json | null
          board_approval_recorded_at?: string | null
          board_approval_recorded_by?: string | null
          board_speech_approval_at?: string | null
          board_speech_approval_by?: string | null
          board_synthetic_speech_approved?: boolean
          brand_name: string
          completed_at?: string | null
          created_at?: string
          created_by_user_id?: string | null
          decision_log?: Json
          duration?: number
          forward_read_agreed_at?: string | null
          forward_read_agreed_by?: string | null
          forward_read_paused_at?: string | null
          forward_read_version?: string
          freeze_prompt?: string | null
          id?: string
          opened_at?: string | null
          pre_brief?: string | null
          preparation_config?: Json
          preparation_notes?: string
          real_board_members_approved?: boolean
          red_team_score?: Json | null
          room_audio_enabled?: boolean
          scenario_narrative?: string | null
          scenario_title?: string | null
          session_code: string
          session_label?: string | null
          started_at?: string | null
          status?: string
          team_mode?: string
        }
        Update: {
          blue_team_score?: Json | null
          board_approval_recorded_at?: string | null
          board_approval_recorded_by?: string | null
          board_speech_approval_at?: string | null
          board_speech_approval_by?: string | null
          board_synthetic_speech_approved?: boolean
          brand_name?: string
          completed_at?: string | null
          created_at?: string
          created_by_user_id?: string | null
          decision_log?: Json
          duration?: number
          forward_read_agreed_at?: string | null
          forward_read_agreed_by?: string | null
          forward_read_paused_at?: string | null
          forward_read_version?: string
          freeze_prompt?: string | null
          id?: string
          opened_at?: string | null
          pre_brief?: string | null
          preparation_config?: Json
          preparation_notes?: string
          real_board_members_approved?: boolean
          red_team_score?: Json | null
          room_audio_enabled?: boolean
          scenario_narrative?: string | null
          scenario_title?: string | null
          session_code?: string
          session_label?: string | null
          started_at?: string | null
          status?: string
          team_mode?: string
        }
        Relationships: []
      }
      exercise_teams: {
        Row: {
          decisions_correct: number | null
          decisions_total: number | null
          id: string
          is_connected: boolean | null
          joined_at: string | null
          narrative_control: number | null
          reputation_damage: number | null
          session_id: string
          team_name: string | null
          team_type: string
          user_id: string | null
        }
        Insert: {
          decisions_correct?: number | null
          decisions_total?: number | null
          id?: string
          is_connected?: boolean | null
          joined_at?: string | null
          narrative_control?: number | null
          reputation_damage?: number | null
          session_id: string
          team_name?: string | null
          team_type: string
          user_id?: string | null
        }
        Update: {
          decisions_correct?: number | null
          decisions_total?: number | null
          id?: string
          is_connected?: boolean | null
          joined_at?: string | null
          narrative_control?: number | null
          reputation_damage?: number | null
          session_id?: string
          team_name?: string | null
          team_type?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "exercise_teams_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "exercise_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      exercise_video_jobs: {
        Row: {
          access_paused: boolean
          created_at: string
          error_code: string | null
          error_message: string | null
          host_reviewed_at: string | null
          host_reviewed_by: string | null
          id: string
          inject_id: string | null
          ip_hash: string | null
          progress: number
          provider_job_id: string | null
          script: string
          session_id: string
          speaker: string
          status: string
          storage_path: string | null
          user_id: string
          video_kind: string
          watermark_applied: boolean
        }
        Insert: {
          access_paused?: boolean
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          host_reviewed_at?: string | null
          host_reviewed_by?: string | null
          id?: string
          inject_id?: string | null
          ip_hash?: string | null
          progress?: number
          provider_job_id?: string | null
          script: string
          session_id: string
          speaker: string
          status?: string
          storage_path?: string | null
          user_id: string
          video_kind?: string
          watermark_applied?: boolean
        }
        Update: {
          access_paused?: boolean
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          host_reviewed_at?: string | null
          host_reviewed_by?: string | null
          id?: string
          inject_id?: string | null
          ip_hash?: string | null
          progress?: number
          provider_job_id?: string | null
          script?: string
          session_id?: string
          speaker?: string
          status?: string
          storage_path?: string | null
          user_id?: string
          video_kind?: string
          watermark_applied?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "exercise_video_jobs_inject_id_fkey"
            columns: ["inject_id"]
            isOneToOne: false
            referencedRelation: "exercise_injects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exercise_video_jobs_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "exercise_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      forward_read_agreements: {
        Row: {
          agreed_at: string
          agreed_by: string
          id: string
          session_id: string
        }
        Insert: {
          agreed_at?: string
          agreed_by: string
          id?: string
          session_id: string
        }
        Update: {
          agreed_at?: string
          agreed_by?: string
          id?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forward_read_agreements_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "exercise_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      forward_read_usage: {
        Row: {
          hour_start: string
          ip_hash: string
          requests: number
        }
        Insert: {
          hour_start: string
          ip_hash: string
          requests?: number
        }
        Update: {
          hour_start?: string
          ip_hash?: string
          requests?: number
        }
        Relationships: []
      }
      host_session_preparations: {
        Row: {
          host_notes: string
          session_id: string
        }
        Insert: {
          host_notes?: string
          session_id: string
        }
        Update: {
          host_notes?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "host_session_preparations_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: true
            referencedRelation: "exercise_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      mdm_alerts: {
        Row: {
          alert_type: string
          brand_name: string
          created_at: string
          current_frequency: number | null
          frequency_change_percent: number | null
          id: string
          is_read: boolean
          narrative_description: string
          narrative_id: string
          previous_frequency: number | null
          severity: string
          user_id: string
        }
        Insert: {
          alert_type: string
          brand_name: string
          created_at?: string
          current_frequency?: number | null
          frequency_change_percent?: number | null
          id?: string
          is_read?: boolean
          narrative_description: string
          narrative_id: string
          previous_frequency?: number | null
          severity: string
          user_id: string
        }
        Update: {
          alert_type?: string
          brand_name?: string
          created_at?: string
          current_frequency?: number | null
          frequency_change_percent?: number | null
          id?: string
          is_read?: boolean
          narrative_description?: string
          narrative_id?: string
          previous_frequency?: number | null
          severity?: string
          user_id?: string
        }
        Relationships: []
      }
      mdm_narratives_history: {
        Row: {
          brand_name: string
          created_at: string
          detected_at: string
          frequency: number
          id: string
          keywords: string[]
          narrative_description: string
          narrative_id: string
          narrative_type: string
          severity: string
          user_id: string
        }
        Insert: {
          brand_name: string
          created_at?: string
          detected_at?: string
          frequency?: number
          id?: string
          keywords?: string[]
          narrative_description: string
          narrative_id: string
          narrative_type: string
          severity: string
          user_id: string
        }
        Update: {
          brand_name?: string
          created_at?: string
          detected_at?: string
          frequency?: number
          id?: string
          keywords?: string[]
          narrative_description?: string
          narrative_id?: string
          narrative_type?: string
          severity?: string
          user_id?: string
        }
        Relationships: []
      }
      person_mdm_narratives: {
        Row: {
          brand_name: string
          created_at: string
          detected_at: string
          frequency: number
          id: string
          keywords: string[]
          narrative_description: string
          narrative_id: string
          narrative_type: string
          person_id: string
          severity: string
          user_id: string
        }
        Insert: {
          brand_name: string
          created_at?: string
          detected_at?: string
          frequency?: number
          id?: string
          keywords?: string[]
          narrative_description: string
          narrative_id: string
          narrative_type: string
          person_id: string
          severity: string
          user_id: string
        }
        Update: {
          brand_name?: string
          created_at?: string
          detected_at?: string
          frequency?: number
          id?: string
          keywords?: string[]
          narrative_description?: string
          narrative_id?: string
          narrative_type?: string
          person_id?: string
          severity?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "person_mdm_narratives_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "brand_people"
            referencedColumns: ["id"]
          },
        ]
      }
      person_mentions_history: {
        Row: {
          brand_name: string
          created_at: string
          id: string
          mention_count: number
          negative_count: number
          neutral_count: number
          person_id: string
          positive_count: number
          sentiment_score: number
          user_id: string
        }
        Insert: {
          brand_name: string
          created_at?: string
          id?: string
          mention_count?: number
          negative_count?: number
          neutral_count?: number
          person_id: string
          positive_count?: number
          sentiment_score: number
          user_id: string
        }
        Update: {
          brand_name?: string
          created_at?: string
          id?: string
          mention_count?: number
          negative_count?: number
          neutral_count?: number
          person_id?: string
          positive_count?: number
          sentiment_score?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "person_mentions_history_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "brand_people"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_access_requests: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          brand_name: string
          created_at: string
          decision_notes: string | null
          email: string
          email_domain_matches_brand: boolean | null
          full_name: string
          id: string
          organisation: string
          status: string
          use_case: string | null
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          brand_name: string
          created_at?: string
          decision_notes?: string | null
          email: string
          email_domain_matches_brand?: boolean | null
          full_name: string
          id?: string
          organisation: string
          status?: string
          use_case?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          brand_name?: string
          created_at?: string
          decision_notes?: string | null
          email?: string
          email_domain_matches_brand?: boolean | null
          full_name?: string
          id?: string
          organisation?: string
          status?: string
          use_case?: string | null
        }
        Relationships: []
      }
      red_visual_requests: {
        Row: {
          brief: string
          claim: string
          created_at: string
          format: string
          host_note: string | null
          id: string
          inject_id: string | null
          phase: string | null
          reach: number
          session_id: string
          status: string
          team_id: string
        }
        Insert: {
          brief: string
          claim?: string
          created_at?: string
          format: string
          host_note?: string | null
          id?: string
          inject_id?: string | null
          phase?: string | null
          reach?: number
          session_id: string
          status?: string
          team_id: string
        }
        Update: {
          brief?: string
          claim?: string
          created_at?: string
          format?: string
          host_note?: string | null
          id?: string
          inject_id?: string | null
          phase?: string | null
          reach?: number
          session_id?: string
          status?: string
          team_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "red_visual_requests_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "exercise_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "red_visual_requests_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "exercise_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      sentiment_history: {
        Row: {
          brand_name: string
          created_at: string
          id: string
          negative_count: number
          neutral_count: number
          positive_count: number
          sentiment_score: number
          total_mentions: number
          user_id: string | null
        }
        Insert: {
          brand_name: string
          created_at?: string
          id?: string
          negative_count: number
          neutral_count: number
          positive_count: number
          sentiment_score: number
          total_mentions: number
          user_id?: string | null
        }
        Update: {
          brand_name?: string
          created_at?: string
          id?: string
          negative_count?: number
          neutral_count?: number
          positive_count?: number
          sentiment_score?: number
          total_mentions?: number
          user_id?: string | null
        }
        Relationships: []
      }
      user_brand_access: {
        Row: {
          brand_name: string
          created_at: string
          id: string
          user_id: string
        }
        Insert: {
          brand_name: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          brand_name?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_approve_access_request: {
        Args: { _notes?: string; _request_id: string }
        Returns: Json
      }
      admin_reject_access_request: {
        Args: { _notes?: string; _request_id: string }
        Returns: undefined
      }
      blue_disable_forward_read: {
        Args: { _session_id: string }
        Returns: undefined
      }
      claim_brand_access: { Args: never; Returns: string }
      claim_forward_read_request: {
        Args: { _ip_hash: string }
        Returns: boolean
      }
      find_recent_signup: {
        Args: { _email: string }
        Returns: {
          created_at: string
          id: string
        }[]
      }
      get_my_locked_brand: { Args: never; Returns: string }
      host_delete_session: { Args: { _session_id: string }; Returns: undefined }
      host_enable_forward_read: {
        Args: { _room_agreed: boolean; _session_id: string }
        Returns: undefined
      }
      host_fire_prepared_inject: {
        Args: { _inject_id: string }
        Returns: undefined
      }
      host_lock_session: { Args: { _session_id: string }; Returns: undefined }
      host_set_room_audio: {
        Args: { _enabled: boolean; _session_id: string }
        Returns: undefined
      }
      is_admin: { Args: { _uid: string }; Returns: boolean }
      is_red_member: {
        Args: { _session_id: string; _user_id: string }
        Returns: boolean
      }
      is_session_host: {
        Args: { _session_id: string; _user_id: string }
        Returns: boolean
      }
      is_session_participant: {
        Args: { _session_id: string; _user_id: string }
        Returns: boolean
      }
      join_exercise_team: {
        Args: {
          _code?: string
          _session_id: string
          _team_name: string
          _team_type: string
        }
        Returns: string
      }
      list_session_team_slots: {
        Args: { _code?: string; _session_id: string }
        Returns: {
          is_connected: boolean
          team_name: string
          team_type: string
        }[]
      }
      lookup_session_by_code: {
        Args: { _code: string }
        Returns: {
          brand_name: string
          created_at: string
          duration: number
          id: string
          session_code: string
          status: string
          team_mode: string
        }[]
      }
      red_fire_inject: { Args: { _inject_id: string }; Returns: undefined }
      red_set_queue: { Args: { _inject_ids: string[] }; Returns: undefined }
      stop_forward_read_request: {
        Args: { _session_id: string; _version: string }
        Returns: undefined
      }
      user_can_access_realtime_topic: {
        Args: { _topic: string }
        Returns: boolean
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
