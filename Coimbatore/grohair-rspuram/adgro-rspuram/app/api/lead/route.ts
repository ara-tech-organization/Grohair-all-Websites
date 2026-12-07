// app/api/lead/route.ts
import { NextResponse } from 'next/server'

interface LeadData {
  name: string
  phone: string
  email?: string
  concern?: string
  source?: string
  pageUrl?: string
}

/**
 * Send lead data to TeleCRM
 */
async function sendToTeleCRM(leadData: LeadData) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 15000)

  const endpoint = process.env.TELECRM_API_URL

  if (!endpoint) {
    throw new Error('TELECRM_API_URL environment variable is not set')
  }

  if (!process.env.TELECRM_API_KEY) {
    throw new Error('TELECRM_API_KEY environment variable is not set')
  }

  // Prepare the concern/treatment field
  let treatment = leadData.concern || "Oxygen Laser Therapy";
  // Map form concerns to TeleCRM field values if needed
  const concernMapping: Record<string, string> = {
    "Oxygen Laser Therapy": "Oxygen Laser Therapy",
    "Cosmetic Hair System": "Cosmetic Hair System",
    "Mesotherapy": "Mesotherapy",
    "Hair Transplantation": "Hair Transplantation",
    "Hair Loss": "Hair Loss",
    "Baldness": "Baldness",
    "Hair Thinning": "Hair Thinning",
    "Alopecia Areata": "Alopecia Areata",
    "Receding Hairline": "Receding Hairline",
    "Genetic Hair Loss": "Genetic Hair Loss",
    "GFC": "GFC",
    "Hair Stimulation therapy": "Hair Stimulation therapy"
  };

  const telecrmConcern = concernMapping[treatment] || treatment;

  // Extract domain from page URL for cleaner source
  let pageSource = "website-leads";
  if (leadData.pageUrl) {
    try {
      const url = new URL(leadData.pageUrl);
      // Get the pathname without query params for cleaner source
      const pathname = url.pathname;
      // Use specific page names based on path
      if (pathname === '/') {
        pageSource = "website-homepage";
      } else if (pathname.includes('/thank-you')) {
        pageSource = "website-thank-you-page";
      } else {
        // Clean up pathname for TeleCRM
        pageSource = `website${pathname.replace(/\//g, '-').replace(/-$/, '').replace(/^-/, '')}`;
        if (pageSource.length > 50) {
          // Truncate if too long for TeleCRM field
          pageSource = pageSource.substring(0, 50);
        }
      }
    } catch (error) {
      console.warn('Could not parse page URL:', leadData.pageUrl);
      pageSource = "website-leads";
    }
  }

  try {
    const telecrmPayload = {
      fields: {
        Id: "",
        name: leadData.name,
        email: leadData.email || "",
        phone: leadData.phone.replace(/\D/g, ''), // Remove non-digits
        city_1: "",
        preferredtime: "",
        preferreddate: "",
        message: leadData.concern || "",
        select_the_procedure: telecrmConcern,
        Country: "",
        LeadID: "",
        "CreatedOn": new Date().toLocaleString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        }),
        "Lead Stage": "",
        "Lead Status": "new",
        "Lead Request Type": "consultation",
        "PageName": pageSource,
        "State": "",
        "Age": "",
        "Source": leadData.pageUrl || "", // Store full URL as source
      },
      actions: [
        {
          "type": "SYSTEM_NOTE",
          "text": `Lead Source: ${pageSource} | Form: Lead Form 1`
        },
        {
          "type": "SYSTEM_NOTE",
          "text": `Page URL: ${leadData.pageUrl || 'Not provided'}`
        },
        {
          "type": "SYSTEM_NOTE",
          "text": `Treatment/Concern: ${telecrmConcern}`
        },
        {
          "type": "SYSTEM_NOTE", 
          "text": `Form Submitted: Lead Form 1 at ${new Date().toLocaleString()}`
        }
      ]
    }

    console.log('Sending to TeleCRM:', {
      endpoint,
      payload: telecrmPayload
    })

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.TELECRM_API_KEY}`,
        'X-Client-ID': 'nextjs-website-hair-form',
        'Accept': 'application/json',
      },
      body: JSON.stringify(telecrmPayload),
      signal: controller.signal,
    })

    clearTimeout(timeout)

    // Handle 204 No Content response
    if (response.status === 204) {
      console.log('TeleCRM returned 204 No Content - lead created successfully')
      return { 
        status: 'success', 
        message: 'Lead created successfully',
        telecrmId: `TC-${Date.now()}`
      }
    }

    const responseText = await response.text()

    // Check for HTML response (common error)
    if (
      responseText.trim().startsWith('<!DOCTYPE') ||
      responseText.trim().startsWith('<html') ||
      responseText.includes('<!DOCTYPE html>')
    ) {
      console.warn(`HTML response from TeleCRM`, {
        status: response.status,
        headers: Object.fromEntries(response.headers.entries()),
        bodyPreview: responseText.slice(0, 200),
      })
      throw new Error('TeleCRM returned HTML response instead of JSON. Check API endpoint URL.')
    }

    // Try to parse JSON response
    let parsedResponse;
    try {
      parsedResponse = responseText ? JSON.parse(responseText) : {}
    } catch {
      throw new Error(`Invalid JSON from TeleCRM: ${responseText.slice(0, 100)}...`)
    }

    if (!response.ok) {
      console.error('TeleCRM API error:', {
        status: response.status,
        response: parsedResponse
      })
      throw new Error(parsedResponse.message || `HTTP ${response.status} from TeleCRM`)
    }

    console.log('TeleCRM API success:', parsedResponse)
    return parsedResponse

  } catch (error) {
    clearTimeout(timeout)
    console.error('TeleCRM submission error:', error)
    throw error instanceof Error ? error : new Error(String(error))
  }
}

/**
 * Handle POST request from the form
 */
export async function POST(request: Request) {
  console.log('Received lead submission from Get In Touch form')
  
  try {
    const data = await request.json()
    console.log('Form data:', data)

    // Validate required fields
    if (!data.name || !data.phone) {
      return NextResponse.json(
        { 
          success: false,
          error: 'Missing required fields',
          message: 'Please provide both name and phone number' 
        },
        { status: 400 }
      )
    }

    // Validate phone number format (basic validation)
    const phoneRegex = /^[0-9\s\-\(\)\+]{10,}$/;
    const cleanedPhone = data.phone.replace(/\D/g, '');
    if (cleanedPhone.length < 10) {
      return NextResponse.json(
        { 
          success: false,
          error: 'Invalid phone number',
          message: 'Please provide a valid phone number with at least 10 digits' 
        },
        { status: 400 }
      )
    }

    // Get origin/URL from request headers
    const origin = request.headers.get('origin') || request.headers.get('referer') || '';
    let pageUrl = data.pageUrl || '';
    
    // If pageUrl not provided in data, try to construct from origin
    if (!pageUrl && origin) {
      // Try to get the specific page path if available
      const referer = request.headers.get('referer');
      if (referer) {
        pageUrl = referer;
      } else {
        pageUrl = origin;
      }
    }

    // Prepare lead data
    const leadData: LeadData = {
      name: data.name.trim(),
      phone: data.phone,
      email: data.email?.trim(),
      concern: data.concern || data.treatment || "Oxygen Laser Therapy",
      source: data.source || "website-leads",
      pageUrl: pageUrl
    }

    // Send to TeleCRM
    const telecrmResponse = await sendToTeleCRM(leadData)

    return NextResponse.json(
      {
        success: true,
        message: 'Your consultation has been booked successfully!',
        data: {
          name: leadData.name,
          phone: leadData.phone,
          concern: leadData.concern,
          pageUrl: leadData.pageUrl,
          submittedAt: new Date().toISOString()
        },
        telecrmResponse,
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Lead processing error:', error)

    // Provide user-friendly error messages
    let errorMessage = 'Failed to submit your consultation request';
    let errorDetails = error instanceof Error ? error.message : 'Unknown error';
    
    if (errorMessage.includes('environment variable')) {
      errorMessage = 'Server configuration error';
    } else if (errorMessage.includes('HTML response')) {
      errorMessage = 'Integration service temporarily unavailable';
    }

    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
        details: process.env.NODE_ENV === 'development' ? errorDetails : undefined,
        message: 'Please try again or contact us directly',
        referenceId: `ERR-${Date.now()}`,
      },
      { status: 500 }
    )
  }
}

/**
 * Handle OPTIONS request for CORS
 */
export async function OPTIONS(request: Request) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  })
}